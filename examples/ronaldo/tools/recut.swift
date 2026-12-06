// Re-cut one person with the head kept: the subject instance under a chosen
// point, joined with the person matte (which keeps dark hair against a dark
// crowd) wherever that matte lies close to the subject. Then the clean edge
// treatment: matte pulled in, feathered, and the subject's own colour spread
// to the edge so no halo survives.
// usage: recut in.png out.png px py grow [top]   (px, py from the top-left; top: only the upper fraction of the frame takes the person matte)
import Vision
import CoreImage
import AppKit
let a = CommandLine.arguments
let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!.settingAlphaOne(in: .infinite)
let ext = ci.extent
let px = Double(a[3])!, py = Double(a[4])!, grow = Double(a[5])!, top = a.count > 6 ? Double(a[6])! : 1.0
func f(_ n: String, _ p: [String: Any]) -> CIImage { CIFilter(name: n, parameters: p)!.outputImage! }
let h = VNImageRequestHandler(ciImage: ci)
let inst = VNGenerateForegroundInstanceMaskRequest()
let person = VNGeneratePersonSegmentationRequest(); person.qualityLevel = .accurate; person.outputPixelFormat = kCVPixelFormatType_OneComponent8
try h.perform([inst, person])
guard let r = inst.results?.first else { print("no subject"); exit(1) }
// The instance under the point.
let lab = CIImage(cvPixelBuffer: r.instanceMask)
let lw = Int(lab.extent.width), lh = Int(lab.extent.height)
var lb = [UInt8](repeating: 0, count: lw * lh * 4)
CIContext().render(lab, toBitmap: &lb, rowBytes: lw * 4, bounds: lab.extent, format: .RGBA8, colorSpace: nil)
let ix = max(0, Int(px / ext.width * Double(lw))), iy = max(0, Int(py / ext.height * Double(lh)))
var pickId = Int(lb[(iy * lw + ix) * 4])
if pickId == 0 { pickId = r.allInstances.first ?? 1 }
print("instance", pickId, "of", r.allInstances.map { $0 })
let instBuf = try r.generateScaledMaskForImage(forInstances: px < 0 ? r.allInstances : IndexSet(integer: pickId), from: h)
var mask = CIImage(cvPixelBuffer: instBuf)
if let pm = person.results?.first {
  var pmask = CIImage(cvPixelBuffer: pm.pixelBuffer)
  pmask = pmask.transformed(by: CGAffineTransform(scaleX: ext.width / pmask.extent.width, y: ext.height / pmask.extent.height))
  let near = f("CIMorphologyMaximum", [kCIInputImageKey: mask, kCIInputRadiusKey: grow]).cropped(to: ext)
  let band = CIImage(color: .white).cropped(to: CGRect(x: 0, y: ext.height * (1 - top), width: ext.width, height: ext.height * top))
  let upper = f("CISourceOverCompositing", [kCIInputImageKey: band, kCIInputBackgroundImageKey: CIImage(color: .black).cropped(to: ext)]).cropped(to: ext)
  let add = f("CIMultiplyCompositing", [kCIInputImageKey: f("CIMultiplyCompositing", [kCIInputImageKey: pmask, kCIInputBackgroundImageKey: near]).cropped(to: ext), kCIInputBackgroundImageKey: upper]).cropped(to: ext)
  mask = f("CIMaximumCompositing", [kCIInputImageKey: mask, kCIInputBackgroundImageKey: add]).cropped(to: ext)
}
mask = f("CIMorphologyMinimum", [kCIInputImageKey: mask, kCIInputRadiusKey: 1.2]).cropped(to: ext)
mask = f("CIGaussianBlur", [kCIInputImageKey: mask, kCIInputRadiusKey: 0.8]).cropped(to: ext)
let inner = f("CIMorphologyMinimum", [kCIInputImageKey: mask, kCIInputRadiusKey: 2.5]).cropped(to: ext)
let clear = CIImage(color: .clear).cropped(to: ext)
let subject = f("CIBlendWithMask", [kCIInputImageKey: ci, kCIInputBackgroundImageKey: clear, kCIInputMaskImageKey: inner])
let spread = f("CIUnpremultiply", [kCIInputImageKey: f("CIGaussianBlur", [kCIInputImageKey: subject, kCIInputRadiusKey: 3.0]).cropped(to: ext)])
let solid = f("CISourceOverCompositing", [kCIInputImageKey: subject, kCIInputBackgroundImageKey: spread]).cropped(to: ext)
let out = f("CIBlendWithMask", [kCIInputImageKey: solid, kCIInputBackgroundImageKey: clear, kCIInputMaskImageKey: mask])
let ctx = CIContext()
let w = Int(ext.width), hh = Int(ext.height)
var buf = [UInt8](repeating: 0, count: w * hh * 4)
ctx.render(out, toBitmap: &buf, rowBytes: w * 4, bounds: ext, format: .RGBA8, colorSpace: nil)
var minX = w, minY = hh, maxX = 0, maxY = 0
for y in 0..<hh { for x in 0..<w where buf[(y * w + x) * 4 + 3] > 8 { minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y) } }
let crop = CGRect(x: CGFloat(minX), y: ext.height - CGFloat(maxY) - 1, width: CGFloat(maxX - minX + 1), height: CGFloat(maxY - minY + 1))
try ctx.writePNGRepresentation(of: out.cropped(to: crop), to: URL(fileURLWithPath: a[2]), format: CIFormat.RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("ok", Int(crop.width), Int(crop.height))
