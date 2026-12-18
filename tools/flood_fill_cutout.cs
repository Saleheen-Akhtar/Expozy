using System;
using System.IO;
using System.Drawing;
using System.Drawing.Imaging;
using System.Collections.Generic;

class FloodFillCutout {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(refPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Precise background model
            // Wall samples (where no letters and no model)
            List<Point> pts = new List<Point>();
            List<double> rList = new List<double>();
            List<double> gList = new List<double>();
            List<double> bList = new List<double>();

            for (int y = 0; y < 350; y += 6) {
                for (int x = 0; x < w; x += 8) {
                    // Regions where wall is guaranteed pure:
                    // y < 38
                    // x in [0..45], [90..130], [165..215] for y < 350
                    // x in [560..600], [630..650], [680..735] for y < 350
                    bool isWallZone = (y < 38) ||
                        (y < 350 && (x <= 45 || (x >= 90 && x <= 130) || (x >= 165 && x <= 215) ||
                                     (x >= 560 && x <= 600) || (x >= 630 && x <= 650) || x >= 680));
                    if (isWallZone) {
                        Color c = src.GetPixel(x, y);
                        // Make sure it's wall, not letter (letters: R > 205)
                        if (c.R < 185 && c.R > 105) {
                            pts.Add(new Point(x, y));
                            rList.Add(c.R);
                            gList.Add(c.G);
                            bList.Add(c.B);
                        }
                    }
                }
            }

            Console.WriteLine("Collected " + pts.Count + " calibration points.");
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

            // Floor baseline at bottom (y > 365)
            // Floor gradient is lighter than wall
            double floorR = 200, floorG = 164, floorB = 130;

            // 2. Classify each pixel as definitely Background candidate
            // A pixel is BackgroundCandidate if:
            // - It matches the wall polynomial closely (dist < 14)
            // - OR it is a bright letter pixel outside the model (R > 208, G > 185, B > 150)
            // - OR on the floor (y > 365) it matches the floor color closely and not on shoes
            bool[,] isBgCandidate = new bool[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    double dr = c.R - bgR[x, y];
                    double dg = c.G - bgG[x, y];
                    double db = c.B - bgB[x, y];
                    double distWall = Math.Sqrt(dr*dr + dg*dg + db*db);

                    bool isLetter = (c.R > 208 && c.G > 185 && c.B > 150 && (c.R - c.B) < 65);

                    // Floor check (y >= 368)
                    bool isFloor = false;
                    if (y >= 368) {
                        double fdr = c.R - floorR;
                        double fdg = c.G - floorG;
                        double fdb = c.B - floorB;
                        double distFloor = Math.Sqrt(fdr*fdr + fdg*fdg + fdb*fdb);
                        // Shoes have R < 50 or dark leather, while floor has R > 170
                        if (distFloor < 35.0 && c.R > 165) isFloor = true;
                    }

                    if (distWall < 15.0 || isLetter || isFloor) {
                        isBgCandidate[x, y] = true;
                    }
                }
            }

            // 3. Flood Fill from outer edges & under chair
            bool[,] isBackground = new bool[w, h];
            Queue<Point> q = new Queue<Point>();

            // Seeds: top and bottom borders, left and right borders
            for (int x = 0; x < w; x++) {
                if (isBgCandidate[x, 0]) { isBackground[x, 0] = true; q.Enqueue(new Point(x, 0)); }
                if (isBgCandidate[x, 1]) { isBackground[x, 1] = true; q.Enqueue(new Point(x, 1)); }
                if (isBgCandidate[x, h - 1]) { isBackground[x, h - 1] = true; q.Enqueue(new Point(x, h - 1)); }
            }
            for (int y = 0; y < h; y++) {
                if (isBgCandidate[0, y]) { isBackground[0, y] = true; q.Enqueue(new Point(0, y)); }
                if (isBgCandidate[w - 1, y]) { isBackground[w - 1, y] = true; q.Enqueue(new Point(w - 1, y)); }
            }

            // Seed under chair center (370, 325)
            if (isBgCandidate[370, 325]) {
                isBackground[370, 325] = true;
                q.Enqueue(new Point(370, 325));
            }

            // Seed between shoes (370, 395)
            if (isBgCandidate[370, 395]) {
                isBackground[370, 395] = true;
                q.Enqueue(new Point(370, 395));
            }

            int[] dx = new int[] { -1, 1, 0, 0 };
            int[] dy = new int[] { 0, 0, -1, 1 };

            while (q.Count > 0) {
                Point p = q.Dequeue();
                for (int i = 0; i < 4; i++) {
                    int nx = p.X + dx[i];
                    int ny = p.Y + dy[i];
                    if (nx >= 0 && nx < w && ny >= 0 && ny < h) {
                        if (!isBackground[nx, ny] && isBgCandidate[nx, ny]) {
                            isBackground[nx, ny] = true;
                            q.Enqueue(new Point(nx, ny));
                        }
                    }
                }
            }

            Console.WriteLine("Flood fill complete.");

            // 4. Invert: foreground is anything NOT background
            // Plus: any pixel outside bounding envelope of character is definitely background
            // Bounds: y in [42..413], x in [220..540]
            bool[,] foreground = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (y < 42 || y > 413 || x < 215 || x > 545) continue;
                    if (!isBackground[x, y]) {
                        foreground[x, y] = true;
                    }
                }
            }

            // 5. Morphological closing (fill tiny pinholes inside fabric, 1-pixel radius)
            bool[,] closed = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (foreground[x, y]) {
                        closed[x, y] = true;
                    } else {
                        // Check if surrounded by foreground
                        int count = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && foreground[cx, cy]) count++;
                            }
                        }
                        if (count >= 6) closed[x, y] = true; // Pin-hole fill
                    }
                }
            }

            // 6. Output final PNG with clean alpha antialiasing
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (!closed[x, y]) {
                        // Contact shadow on floor under shoes
                        if (y >= 398 && ((x >= 225 && x <= 315) || (x >= 450 && x <= 538))) {
                            Color c = src.GetPixel(x, y);
                            if (c.R < 155) {
                                int dark = Math.Max(0, 155 - c.R);
                                byte shadowAlpha = (byte)Math.Min(220, dark * 2.4);
                                cutout.SetPixel(x, y, Color.FromArgb(shadowAlpha, 22, 16, 12));
                                continue;
                            }
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(0, 0, 0, 0));
                    } else {
                        Color c = src.GetPixel(x, y);

                        // Antialiasing: check distance to background edge
                        int neighbors = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && closed[cx, cy]) neighbors++;
                            }
                        }

                        byte alpha = 255;
                        if (neighbors < 8) {
                            alpha = (byte)(neighbors * 28 + 30);
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(alpha, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png", ImageFormat.Png);
            Console.WriteLine("Saved flood-fill hero_character_standalone.png successfully!");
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
