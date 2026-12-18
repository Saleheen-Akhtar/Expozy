using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class CleanCutoutMaster {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Precise background model
            List<Point> pts = new List<Point>();
            List<double> rList = new List<double>();
            List<double> gList = new List<double>();
            List<double> bList = new List<double>();

            for (int y = 0; y < 350; y += 6) {
                for (int x = 0; x < w; x += 8) {
                    bool isWallZone = (y < 38) ||
                        (y < 350 && (x <= 45 || (x >= 90 && x <= 130) || (x >= 165 && x <= 215) ||
                                     (x >= 560 && x <= 600) || (x >= 630 && x <= 650) || x >= 680));
                    if (isWallZone) {
                        Color c = src.GetPixel(x, y);
                        if (c.R < 185 && c.R > 105) {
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

            // 2. Precise Anatomical Envelope for each scanline y
            int[] leftBound = new int[h];
            int[] rightBound = new int[h];

            for (int y = 0; y < h; y++) {
                if (y < 42 || y > 413) {
                    leftBound[y] = -1; rightBound[y] = -1;
                } else if (y <= 118) {
                    // Head: starts around 344..346, ends at 403..404
                    leftBound[y] = 344;
                    rightBound[y] = 404;
                } else if (y <= 138) {
                    // Neck & Collar
                    leftBound[y] = 336;
                    rightBound[y] = 408;
                } else if (y <= 175) {
                    // Shoulders slope
                    float t = (y - 138.0f) / 37.0f;
                    leftBound[y] = (int)(336.0f - t * (336.0f - 264.0f));
                    rightBound[y] = (int)(408.0f + t * (465.0f - 408.0f));
                } else if (y <= 265) {
                    // Blazer Torso & Arms
                    leftBound[y] = 260;
                    rightBound[y] = 495;
                } else if (y <= 370) {
                    // Trousers & Thighs
                    leftBound[y] = 250;
                    rightBound[y] = 515;
                } else {
                    // Shoes
                    leftBound[y] = 220;
                    rightBound[y] = 542;
                }
            }

            // 3. Find edge precision per line
            // Starting from leftBound inwards, find where person starts
            bool[,] foreground = new bool[w, h];

            for (int y = 0; y < h; y++) {
                if (leftBound[y] == -1) continue;

                int minX = leftBound[y];
                int maxX = rightBound[y];

                // If in head zone (y in 42..118), let's find exact hair start
                if (y <= 118) {
                    // Hair color distance from wall is large (wall is ~160, hair is ~20..70)
                    for (int x = minX; x <= maxX; x++) {
                        Color c = src.GetPixel(x, y);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double dist = Math.Sqrt(dr*dr + dg*dg + db*db);
                        if (dist > 18.0) { minX = x; break; }
                    }
                    for (int x = maxX; x >= minX; x--) {
                        Color c = src.GetPixel(x, y);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double dist = Math.Sqrt(dr*dr + dg*dg + db*db);
                        if (dist > 18.0) { maxX = x; break; }
                    }
                }

                // If in shoulder slope (y in 139..175), refine left and right shoulder edges
                if (y >= 139 && y <= 175) {
                    // Right shoulder edge
                    for (int x = maxX; x >= minX; x--) {
                        Color c = src.GetPixel(x, y);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double dist = Math.Sqrt(dr*dr + dg*dg + db*db);
                        if (dist > 16.0) { maxX = x; break; }
                    }
                    // Left shoulder edge (avoid letter 'l' which has R > 210, G > 185)
                    for (int x = minX; x <= maxX; x++) {
                        Color c = src.GetPixel(x, y);
                        bool isLetterL = (c.R > 212 && c.G > 188 && c.B > 155 && (c.R - c.B) < 60);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double dist = Math.Sqrt(dr*dr + dg*dg + db*db);
                        if (!isLetterL && dist > 14.0) { minX = x; break; }
                    }
                }

                for (int x = minX; x <= maxX; x++) {
                    // Space under chair opening (y in 276..370, x in 346..394)
                    if (y >= 276 && y <= 370 && x >= 346 && x <= 394) {
                        Color c = src.GetPixel(x, y);
                        double dr = c.R - bgR[x, y];
                        double dg = c.G - bgG[x, y];
                        double db = c.B - bgB[x, y];
                        double dist = Math.Sqrt(dr*dr + dg*dg + db*db);
                        // Only keep chrome chair legs
                        if (dist < 22.0) continue;
                    }

                    // Floor space between shoes (y > 370)
                    if (y > 370) {
                        bool isLeftShoe = (x >= 220 && x <= 312);
                        bool isRightShoe = (x >= 452 && x <= 542);
                        if (!isLeftShoe && !isRightShoe) continue;
                    }

                    foreground[x, y] = true;
                }
            }

            // 4. Fill any internal fabric pinholes
            bool[,] closed = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (foreground[x, y]) {
                        closed[x, y] = true;
                    } else {
                        int count = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && foreground[cx, cy]) count++;
                            }
                        }
                        if (count >= 5) closed[x, y] = true;
                    }
                }
            }

            // 5. Output transparent PNG with antialiased boundary and contact shadows
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!closed[x, y]) {
                        // Ground contact shadow under shoes
                        if (y >= 396 && ((x >= 220 && x <= 315) || (x >= 450 && x <= 540))) {
                            Color c = src.GetPixel(x, y);
                            if (c.R < 155) {
                                int dark = Math.Max(0, 155 - c.R);
                                byte shadowAlpha = (byte)Math.Min(220, dark * 2.5);
                                cutout.SetPixel(x, y, Color.FromArgb(shadowAlpha, 22, 16, 12));
                                continue;
                            }
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else {
                        Color c = src.GetPixel(x, y);

                        // Antialiasing: check distance to boundary
                        int neighbors = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && closed[cx, cy]) neighbors++;
                            }
                        }

                        byte alpha = 255;
                        if (neighbors < 8) {
                            alpha = (byte)(neighbors * 28 + 31);
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(alpha, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png", ImageFormat.Png);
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
