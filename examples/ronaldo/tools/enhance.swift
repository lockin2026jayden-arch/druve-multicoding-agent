import CoreImage
import AppKit
let a = CommandLine.arguments
let scale = Double(a[3]) ?? 2
var img = CIImage(contentsOf: URL(fileURLWithPath: a[1]))!
let up = CIFilter(name: "CILanczosScaleTransform")!; up.setValue(img, forKey: kCIInputImageKey); up.setValue(scale, forKey: kCIInputScaleKey); up.setValue(1.0, forKey: kCIInputAspectRatioKey); img = up.outputImage!
let nr = CIFilter(name: "CINoiseReduction")!; nr.setValue(img, forKey: kCIInputImageKey); nr.setValue(0.015, forKey: "inputNoiseLevel"); nr.setValue(0.5, forKey: kCIInputSharpnessKey); img = nr.outputImage!
let us = CIFilter(name: "CIUnsharpMask")!; us.setValue(img, forKey: kCIInputImageKey); us.setValue(2.2 * scale, forKey: kCIInputRadiusKey); us.setValue(0.55, forKey: kCIInputIntensityKey); img = us.outputImage!
let ctx = CIContext()
let ext = img.extent.integral
try ctx.writeJPEGRepresentation(of: img.cropped(to: ext), to: URL(fileURLWithPath: a[2]), colorSpace: CGColorSpace(name: CGColorSpace.sRGB)!, options: [kCGImageDestinationLossyCompressionQuality as CIImageRepresentationOption: 0.9])
print(ext.width, ext.height)
