using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class ContourExtractor {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // Compute background wall color model
            // The wall is mostly visible at y < 40, and on the outer columns
            // Let's sample known background pixels and fit a smooth 2D quadratic
            double[,] bgR = new double[w, h];
            double[,] bgG = new double[w, h];
            double[,] bgB = new double[w, h];

            // Sample background wall:
            // x in [0..220] where no letter
            // x in [530..735] where no letter
            // y in [0..40]
            List<Point> pts = new List<Point>();
            List<double> rList = new List<double>();
            List<double> gList = new List<double>();
            List<double> bList = new List<double>();

            for (int y = 0; y < 350; y += 8) {
                for (int x = 0; x < w; x += 12) {
                    if (y < 40 || (x < 220 && (x < 50 || (x > 85 && x < 135) || (x > 155 && x < 210))) ||
                        (x > 530 && ((x > 560 && x < 605) || (x > 625 && x < 650) || x > 675))) {
                        Color c = src.GetPixel(x, y);
                        // Make sure it's wall, not letter (letters have R > 210)
                        if (c.R < 185 && c.R > 100) {
                            pts.Add(new Point(x, y));
                            rList.Add(c.R);
                            gList.Add(c.G);
                            bList.Add(c.B);
                        }
                    }
                }
            }

            Console.WriteLine("Collected " + pts.Count + " background wall calibration points.");

            // 6-term polynomial fit: 1, x, y, x^2, y^2, x*y
            double[] cR = FitPoly(pts, rList, w, h);
            double[] cG = FitPoly(pts, gList, w, h);
            double[] cB = FitPoly(pts, bList, w, h);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    double nx = (double)x / w;
                    double ny = (double)y / h;
                    double[] b = new double[] { 1.0, nx, ny, nx*nx, ny*ny, nx*ny };
                    for (int k = 0; k < 6; k++) {
                        bgR[x, y] += cR[k] * b[k];
                        bgG[x, y] += cG[k] * b[k];
                        bgB[x, y] += cB[k] * b[k];
                    }
                }
            }

            // Test mask: A pixel is FOREGROUND if:
            // 1. It is within the bounding envelope of the model
            // 2. AND it is NOT a letter pixel (letters: R>205, G>185, B>150, R-B < 65)
            // 3. AND it differs significantly from the wall background
            // OR it's within the model's solid interior!

            bool[,] isLetter = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    // Letters are bright ivory
                    if (c.R > 210 && c.G > 185 && c.B > 152 && (c.R - c.B) < 65) {
                        isLetter[x, y] = true;
                    }
                }
            }

            // Print mask visualization
            using (Bitmap debugBmp = new Bitmap(w, h, PixelFormat.Format24bppRgb)) {
                for (int y = 0; y < h; y++) {
                    for (int x = 0; x < w; x++) {
                        Color c = src.GetPixel(x, y);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double dist = Math.Sqrt(dr*dr + dg*dg + db*db);

                        if (isLetter[x, y]) {
                            debugBmp.SetPixel(x, y, Color.Yellow);
                        } else if (dist < 12.0) {
                            debugBmp.SetPixel(x, y, Color.Black); // Wall background
                        } else {
                            debugBmp.SetPixel(x, y, Color.White); // Model / feature
                        }
                    }
                }
                debugBmp.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\debug_raw_segmentation.png", ImageFormat.Png);
                Console.WriteLine("Saved debug_raw_segmentation.png");
            }
        }
    }

    static double[] FitPoly(List<Point> pts, List<double> vals, int w, int h) {
        int m = 6;
        double[,] ata = new double[m, m];
        double[] atb = new double[m];
        for (int i = 0; i < pts.Count; i++) {
            double x = (double)pts[i].X / w;
            double y = (double)pts[i].Y / h;
            double[] b = new double[] { 1.0, x, y, x*x, y*y, x*y };
            double v = vals[i];
            for (int r = 0; r < m; r++) {
                atb[r] += b[r] * v;
                for (int c = 0; c < m; c++) ata[r, c] += b[r] * b[c];
            }
        }
        for (int i = 0; i < m; i++) {
            int maxR = i;
            for (int r = i + 1; r < m; r++) if (Math.Abs(ata[r, i]) > Math.Abs(ata[maxR, i])) maxR = r;
            for (int c = i; c < m; c++) { double t = ata[i, c]; ata[i, c] = ata[maxR, c]; ata[maxR, c] = t; }
            double tb = atb[i]; atb[i] = atb[maxR]; atb[maxR] = tb;
            double d = ata[i, i];
            for (int c = i; c < m; c++) ata[i, c] /= d;
            atb[i] /= d;
            for (int r = 0; r < m; r++) {
                if (r != i) {
                    double f = ata[r, i];
                    for (int c = i; c < m; c++) ata[r, c] -= f * ata[i, c];
                    atb[r] -= f * atb[i];
                }
            }
        }
        return atb;
    }
}
