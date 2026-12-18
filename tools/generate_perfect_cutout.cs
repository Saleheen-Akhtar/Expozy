using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class PerfectCutoutGenerator {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Fit smooth background wall model
            List<Point> pts = new List<Point>();
            List<double> rList = new List<double>();
            List<double> gList = new List<double>();
            List<double> bList = new List<double>();

            for (int y = 0; y < 350; y += 8) {
                for (int x = 0; x < w; x += 10) {
                    if (y < 40 || (x < 220 && (x < 50 || (x > 85 && x < 135) || (x > 155 && x < 210))) ||
                        (x > 530 && ((x > 560 && x < 605) || (x > 625 && x < 650) || x > 675))) {
                        Color c = src.GetPixel(x, y);
                        if (c.R < 185 && c.R > 100) {
                            pts.Add(new Point(x, y));
                            rList.Add(c.R);
                            gList.Add(c.G);
                            bList.Add(c.B);
                        }
                    }
                }
            }

            double[] cR = FitPoly(pts, rList, w, h);
            double[] cG = FitPoly(pts, gList, w, h);
            double[] cB = FitPoly(pts, bList, w, h);

            double[,] bgR = new double[w, h];
            double[,] bgG = new double[w, h];
            double[,] bgB = new double[w, h];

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

            // 2. Identify Letters ("Tailor Me")
            bool[,] isLetter = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    if (c.R > 208 && c.G > 185 && c.B > 150 && (c.R - c.B) < 65) {
                        isLetter[x, y] = true;
                    }
                }
            }

            // 3. Define the Outer Boundary Envelope of the Character
            // For each y, we determine the valid search bounds [minX, maxX]
            int[] envLeft = new int[h];
            int[] envRight = new int[h];

            for (int y = 0; y < h; y++) {
                if (y < 42) {
                    envLeft[y] = -1; envRight[y] = -1; // Above head
                } else if (y <= 116) {
                    // Head: around 345..400
                    envLeft[y] = 345;
                    envRight[y] = 400;
                } else if (y <= 138) {
                    // Neck & collar: around 338..405
                    envLeft[y] = 338;
                    envRight[y] = 405;
                } else if (y <= 175) {
                    // Shoulders slope:
                    // Left shoulder slopes from 338 at y=138 to 268 at y=175
                    // Right shoulder slopes from 405 at y=138 to 480 at y=175
                    float t = (y - 138.0f) / 37.0f;
                    envLeft[y] = (int)(338.0f - t * (338.0f - 268.0f));
                    envRight[y] = (int)(405.0f + t * (480.0f - 405.0f));
                } else if (y <= 265) {
                    // Blazer Torso & Arms: 260..495
                    envLeft[y] = 260;
                    envRight[y] = 495;
                } else if (y <= 370) {
                    // Trousers & Thighs: 250..518
                    envLeft[y] = 250;
                    envRight[y] = 518;
                } else if (y <= 413) {
                    // Shoes: 220..542
                    envLeft[y] = 220;
                    envRight[y] = 542;
                }
            }

            // 4. Trace the exact left and right edge at each y
            int[] exactLeft = new int[h];
            int[] exactRight = new int[h];

            for (int y = 0; y < h; y++) {
                exactLeft[y] = -1;
                exactRight[y] = -1;
                if (envLeft[y] == -1) continue;

                // Scan from envLeft towards center to find where model starts
                int foundL = -1;
                for (int x = envLeft[y]; x <= envLeft[y] + 45 && x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    double dr = c.R - bgR[x, y];
                    double dg = c.G - bgG[x, y];
                    double db = c.B - bgB[x, y];
                    double dist = Math.Sqrt(dr*dr + dg*dg + db*db);

                    // Check if it's not wall (dist > 12) AND not a background letter
                    if (dist > 12.0 && !isLetter[x, y]) {
                        foundL = x;
                        break;
                    }
                }
                exactLeft[y] = (foundL != -1) ? foundL : envLeft[y];

                // Scan from envRight towards center to find where model ends
                int foundR = -1;
                for (int x = envRight[y]; x >= envRight[y] - 45 && x >= 0; x--) {
                    Color c = src.GetPixel(x, y);
                    double dr = c.R - bgR[x, y];
                    double dg = c.G - bgG[x, y];
                    double db = c.B - bgB[x, y];
                    double dist = Math.Sqrt(dr*dr + dg*dg + db*db);

                    if (dist > 12.0 && !isLetter[x, y]) {
                        foundR = x;
                        break;
                    }
                }
                exactRight[y] = (foundR != -1) ? foundR : envRight[y];
            }

            // 5. Build Foreground Mask
            bool[,] mask = new bool[w, h];

            for (int y = 0; y < h; y++) {
                if (exactLeft[y] == -1) continue;

                for (int x = exactLeft[y]; x <= exactRight[y]; x++) {
                    // Check under-chair open space (y in 276..370):
                    // The center opening between thighs / chair legs
                    if (y >= 276 && y <= 370) {
                        // Check if in center opening:
                        // Left inner thigh is around x=342, right inner thigh is around x=398
                        if (x >= 346 && x <= 394) {
                            Color c = src.GetPixel(x, y);
                            double dr = c.R - bgR[x, y];
                            double dg = c.G - bgG[x, y];
                            double db = c.B - bgB[x, y];
                            double dist = Math.Sqrt(dr*dr + dg*dg + db*db);

                            // In center opening, only keep thin chrome chair legs (dist > 28)
                            if (dist < 20.0) continue;
                        }
                    }

                    // Check space between shoes on floor (y > 370)
                    if (y > 370) {
                        bool isLeftFoot = (x >= 220 && x <= 312);
                        bool isRightFoot = (x >= 452 && x <= 542);
                        if (!isLeftFoot && !isRightFoot) continue; // Floor between shoes
                    }

                    // If it's a letter pixel right at the edge, don't include it
                    if (isLetter[x, y] && (x <= exactLeft[y] + 3 || x >= exactRight[y] - 3)) {
                        continue;
                    }

                    mask[x, y] = true;
                }
            }

            // 6. Smooth mask & Antialias edges
            Bitmap output = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!mask[x, y]) {
                        // Ground contact shadow under shoes
                        if (y >= 395 && ((x >= 220 && x <= 315) || (x >= 450 && x <= 540))) {
                            Color c = src.GetPixel(x, y);
                            if (c.R < 160) {
                                int darkness = Math.Max(0, 160 - c.R);
                                byte shadowAlpha = (byte)Math.Min(210, darkness * 2.2);
                                output.SetPixel(x, y, Color.FromArgb(shadowAlpha, 20, 15, 10));
                                continue;
                            }
                        }
                        output.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else {
                        Color c = src.GetPixel(x, y);
                        // Edge anti-aliasing
                        int neighbors = 0;
                        for (int dy = -1; dy <= 1; dy++) {
                            for (int dx = -1; dx <= 1; dx++) {
                                int nx = x + dx; int ny = y + dy;
                                if (nx >= 0 && nx < w && ny >= 0 && ny < h && mask[nx, ny]) {
                                    neighbors++;
                                }
                            }
                        }

                        byte a = 255;
                        if (neighbors < 8) {
                            a = (byte)(neighbors * 28 + 31); // Soft 32..227 alpha ramp at outer boundary
                        }
                        output.SetPixel(x, y, Color.FromArgb(a, c.R, c.G, c.B));
                    }
                }
            }

            output.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png", ImageFormat.Png);
            Console.WriteLine("Saved clean hero_character_standalone.png successfully!");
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
