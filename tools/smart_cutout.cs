using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Imaging;

class SmartCutout {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // Compute Sobel / gradient magnitude for every pixel
            double[,] grad = new double[w, h];
            double[,] lum = new double[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    lum[x, y] = 0.299 * c.R + 0.587 * c.G + 0.114 * c.B;
                }
            }

            for (int y = 1; y < h - 1; y++) {
                for (int x = 1; x < w - 1; x++) {
                    double gx = lum[x+1, y-1] + 2*lum[x+1, y] + lum[x+1, y+1] - (lum[x-1, y-1] + 2*lum[x-1, y] + lum[x-1, y+1]);
                    double gy = lum[x-1, y+1] + 2*lum[x, y+1] + lum[x+1, y+1] - (lum[x-1, y-1] + 2*lum[x, y-1] + lum[x+1, y-1]);
                    grad[x, y] = Math.Sqrt(gx * gx + gy * gy);
                }
            }

            Console.WriteLine("Max gradient computed.");

            // Output an edge map image to inspect
            using (Bitmap edgeBmp = new Bitmap(w, h, PixelFormat.Format24bppRgb)) {
                for (int y = 0; y < h; y++) {
                    for (int x = 0; x < w; x++) {
                        int val = (int)Math.Min(255, grad[x, y] * 2.0);
                        edgeBmp.SetPixel(x, y, Color.FromArgb(val, val, val));
                    }
                }
                edgeBmp.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\debug_edge_map.png", ImageFormat.Png);
                Console.WriteLine("Saved debug_edge_map.png");
            }
        }
    }
}
