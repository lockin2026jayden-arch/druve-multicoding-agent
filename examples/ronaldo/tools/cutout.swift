// Subject lift with clean edges: the matte is pulled in a little and softened,
// and edge pixels take the subject's own colour from just inside, so no white
// or black halo from the old background survives.
import Vision
import CoreImage
import AppKit
let a = CommandLine.arguments
let ci = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!.settingAlphaOne(in: .infinite)
let req = VNGenerateForegroundInstanceMaskRequest()
let h = VNImageRequestHandler(ciImage: ci)
try h.perform([req])
guard let r = req.results?.first else { print("no subject"); exit(1) }
let maskBuf = try r.generateScaledMaskForImage(forInstances: r.allInstances, from: h)
var mask = CIImage(cvPixelBuffer: maskBuf)
let ext = ci.extent
func f(_ n: String, _ p: [String: Any]) -> CIImage { let x = CIFilter(name: n, parameters: p)!; return x.outputImage! }
// Pull the matte in 1.5px, then feather it 0.8px.
mask = f("CIMorphologyMinimum", [kCIInputImageKey: mask, kCIInputRadiusKey: 1.5]).cropped(to: ext)
mask = f("CIGaussianBlur", [kCIInputImageKey: mask, kCIInputRadiusKey: 0.8]).cropped(to: ext)
// Spread interior colour outward: blur the subject premultiplied by a tighter matte, then divide by the blurred matte.
let inner = f("CIMorphologyMinimum", [kCIInputImageKey: mask, kCIInputRadiusKey: 2.5]).cropped(to: ext)
let subject = f("CIBlendWithMask", [kCIInputImageKey: ci, kCIInputBackgroundImageKey: CIImage(color: .clear).cropped(to: ext), kCIInputMaskImageKey: inner])
let spread = f("CIUnpremultiply", [kCIInputImageKey: f("CIGaussianBlur", [kCIInputImageKey: subject, kCIInputRadiusKey: 3.0]).cropped(to: ext)])
let solid = f("CISourceOverCompositing", [kCIInputImageKey: subject, kCIInputBackgroundImageKey: spread]).cropped(to: ext)
let out = f("CIBlendWithMask", [kCIInputImageKey: solid, kCIInputBackgroundImageKey: CIImage(color: .clear).cropped(to: ext), kCIInputMaskImageKey: mask])
// Crop to the subject.
let ctx = CIContext()
let alphaOnly = f("CIColorMatrix", [kCIInputImageKey: out, "inputRVector": CIVector(x: 0, y: 0, z: 0, w: 1), "inputGVector": CIVector(x: 0, y: 0, z: 0, w: 1), "inputBVector": CIVector(x: 0, y: 0, z: 0, w: 1)])
var minX = Int(ext.width), minY = Int(ext.height), maxX = 0, maxY = 0
let w = Int(ext.width), hh = Int(ext.height)
var buf = [UInt8](repeating: 0, count: w * hh * 4)
ctx.render(alphaOnly, toBitmap: &buf, rowBytes: w * 4, bounds: ext, format: .RGBA8, colorSpace: nil)
for y in 0..<hh { for x in 0..<w where buf[(y * w + x) * 4 + 3] > 8 { minX = min(minX, x); maxX = max(maxX, x); minY = min(minY, y); maxY = max(maxY, y) } }
let crop = CGRect(x: CGFloat(minX), y: ext.height - CGFloat(maxY) - 1, width: CGFloat(maxX - minX + 1), height: CGFloat(maxY - minY + 1))
try ctx.writePNGRepresentation(of: out.cropped(to: crop), to: URL(fileURLWithPath: a[2]), format: CIFormat.RGBA8, colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!)
print("ok", Int(crop.width), Int(crop.height))
