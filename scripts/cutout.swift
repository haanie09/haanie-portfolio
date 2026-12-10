import Foundation
import Vision
import CoreImage
import ImageIO
import UniformTypeIdentifiers

// Usage: swiftc -O scripts/cutout.swift -o /tmp/cutout && /tmp/cutout public/clay/<slug>.jpg out.png && sips -Z 1200 out.png --out public/clay/cut/<slug>.png
// Lifts the foreground subject with Vision and writes a transparent PNG cropped to the subject.
let args = CommandLine.arguments
guard args.count == 3 else { print("usage: cutout in out"); exit(2) }
let inURL = URL(fileURLWithPath: args[1]), outURL = URL(fileURLWithPath: args[2])
guard let src = CGImageSourceCreateWithURL(inURL as CFURL, nil),
      let cg = CGImageSourceCreateImageAtIndex(src, 0, nil) else { print("read fail"); exit(1) }
let req = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cg, options: [:])
do { try handler.perform([req]) } catch { print("vision fail \(error)"); exit(1) }
guard let obs = req.results?.first else { print("no subject"); exit(1) }
let buf = try obs.generateMaskedImage(ofInstances: obs.allInstances, from: handler, croppedToInstancesExtent: true)
let ci = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
guard let outCG = ctx.createCGImage(ci, from: ci.extent),
      let dest = CGImageDestinationCreateWithURL(outURL as CFURL, UTType.png.identifier as CFString, 1, nil) else { print("write fail"); exit(1) }
CGImageDestinationAddImage(dest, outCG, nil)
CGImageDestinationFinalize(dest)
print("\(args[2]) \(outCG.width)x\(outCG.height) instances=\(obs.allInstances.count)")
