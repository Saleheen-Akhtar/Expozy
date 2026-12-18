using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

class PerfectExpozyHero {
    static double[] FitPolynomial(List<Point> pts, List<double> vals) {
        int n = pts.Count;
        int m = 6;
        double[,] ata = new double[m, m];
        double[] atb = new double[m];

        for (int i = 0; i < n; i++) {
            double x = pts[i].X / 736.0;
            double y = pts[i].Y / 414.0;
            double[] basis = new double[] { 1.0, x, y, x * x, y * y, x * y };
            double v = vals[i];

            for (int r = 0; r < m; r++) {
                atb[r] += basis[r] * v;
                for (int c = 0; c < m; c++) ata[r, c] += basis[r] * basis[c];
            }
        }

        for (int i = 0; i < m; i++) {
            int maxR = i;
            for (int r = i + 1; r < m; r++) {
                if (Math.Abs(ata[r, i]) > Math.Abs(ata[maxR, i])) maxR = r;
            }
            for (int c = i; c < m; c++) {
                double tmp = ata[i, c]; ata[i, c] = ata[maxR, c]; ata[maxR, c] = tmp;
            }
            double tmpB = atb[i]; atb[i] = atb[maxR]; atb[maxR] = tmpB;

            double diag = ata[i, i];
            for (int c = i; c < m; c++) ata[i, c] /= diag;
            atb[i] /= diag;

            for (int r = 0; r < m; r++) {
                if (r != i) {
                    double factor = ata[r, i];
                    for (int c = i; c < m; c++) ata[r, c] -= factor * ata[i, c];
                    atb[r] -= factor * atb[i];
                }
            }
        }
        return atb;
    }

    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Calibration points for background
            List<Point> pts = new List<Point>();
            List<double> rVals = new List<double>();
            List<double> gVals = new List<double>();
            List<double> bVals = new List<double>();

            for (int y = 0; y < 350; y += 10) {
                if (y >= 60 && y <= 120) pts.Add(new Point(115, y));
                if (y < 15 || y > 235) {
                    for (int x = 5; x <= 220; x += 15) pts.Add(new Point(x, y));
                    for (int x = 525; x <= 730; x += 15) pts.Add(new Point(x, y));
                }
                if (y >= 40 && y <= 150) pts.Add(new Point(485, y));
            }

            foreach (Point p in pts) {
                Color c = src.GetPixel(p.X, p.Y);
                rVals.Add(c.R); gVals.Add(c.G); bVals.Add(c.B);
            }

            double[] coeffR = FitPolynomial(pts, rVals);
            double[] coeffG = FitPolynomial(pts, gVals);
            double[] coeffB = FitPolynomial(pts, bVals);

            // 2. Clean out old "Tailor Me" text completely
            Bitmap cleanImg = new Bitmap(src);
            bool[,] isText = new bool[w, h];

            for (int y = 0; y < 240; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    double nx = x / 736.0;
                    double ny = y / 414.0;
                    double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                    double bgR = 0, bgG = 0, bgB = 0;
                    for (int k = 0; k < 6; k++) {
                        bgR += coeffR[k] * basis[k];
                        bgG += coeffG[k] * basis[k];
                        bgB += coeffB[k] * basis[k];
                    }

                    double diff = (c.R - bgR) + (c.G - bgG) + (c.B - bgB);

                    // Left background: x < 265
                    if (x < 265 && diff > 35 && c.R > 155) isText[x, y] = true;
                    // Right background: x > 490
                    else if (x > 490 && diff > 35 && c.R > 155) isText[x, y] = true;
                    // Letters above head: y < 45
                    else if (y < 45 && diff > 35 && c.R > 155) isText[x, y] = true;
                    // Letter 'l' above left shoulder
                    else if (x >= 265 && x <= 325 && y >= 45 && y <= 135 && diff > 60 && c.R > 195) isText[x, y] = true;
                    // Letter 'r' above right shoulder
                    else if (x >= 415 && x <= 490 && y >= 45 && y <= 135 && diff > 60 && c.R > 195) isText[x, y] = true;
                    // Letter 'l' stem near chair arm: x in [265..300], y in [135..230]
                    else if (x >= 265 && x <= 295 && y >= 135 && y <= 230 && diff > 60 && c.R > 195) isText[x, y] = true;
                }
            }

            // Dilate mask by 3px
            bool[,] dilated = new bool[w, h];
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (isText[x, y]) {
                        for (int dy = -3; dy <= 3; dy++) {
                            for (int dx = -3; dx <= 3; dx++) {
                                if (dx * dx + dy * dy <= 10) {
                                    int nx = x + dx;
                                    int ny = y + dy;
                                    if (nx >= 0 && nx < w && ny >= 0 && ny < h) dilated[nx, ny] = true;
                                }
                            }
                        }
                    }
                }
            }

            // Inpaint with background surface + camera noise
            Random rnd = new Random(42);
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (dilated[x, y]) {
                        double nx = x / 736.0;
                        double ny = y / 414.0;
                        double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                        double bgR = 0, bgG = 0, bgB = 0;
                        for (int k = 0; k < 6; k++) {
                            bgR += coeffR[k] * basis[k];
                            bgG += coeffG[k] * basis[k];
                            bgB += coeffB[k] * basis[k];
                        }
                        int grain = rnd.Next(7) - 3;
                        int r = Math.Max(0, Math.Min(255, (int)(bgR + grain)));
                        int g = Math.Max(0, Math.Min(255, (int)(bgG + grain)));
                        int b = Math.Max(0, Math.Min(255, (int)(bgB + grain)));
                        cleanImg.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                    }
                }
            }

            // 3. Render "Expozy" onto text layer
            // We'll test two styles: Title Case ("Expozy") and All-Caps ("EXPOZY")
            string[] styles = new string[] { "Expozy", "EXPOZY" };

            foreach (string textToRender in styles) {
                Bitmap textLayer = new Bitmap(w, h, PixelFormat.Format32bppArgb);
                using (Graphics g = Graphics.FromImage(textLayer)) {
                    g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
                    g.SmoothingMode = SmoothingMode.HighQuality;

                    int fontSize = (textToRender == "EXPOZY") ? 185 : 210;
                    Font font = null;
                    try {
                        font = new Font("Bodoni MT", fontSize, FontStyle.Regular, GraphicsUnit.Pixel);
                    } catch {
                        font = new Font("Georgia", fontSize, FontStyle.Regular, GraphicsUnit.Pixel);
                    }

                    Color textColor = Color.FromArgb(255, 246, 239, 229);
                    using (SolidBrush brush = new SolidBrush(textColor)) {
                        // In the reference image, the text was drawn across with slight tracking
                        // Let's draw character by character to control exact spacing across the width!
                        // Total span: from x = 20 to x = 715
                        float startX = 25.0f;
                        float endX = 715.0f;
                        float span = endX - startX;
                        float charStep = span / textToRender.Length;
                        float startY = (textToRender == "EXPOZY") ? 22.0f : 16.0f;

                        for (int i = 0; i < textToRender.Length; i++) {
                            string ch = textToRender.Substring(i, 1);
                            SizeF chSz = g.MeasureString(ch, font);
                            float cx = startX + i * charStep + (charStep - chSz.Width) / 2.0f;
                            g.DrawString(ch, font, brush, new PointF(cx, startY));
                        }
                    }
                    font.Dispose();
                }

                // 4. Composite: Model is in front of the text
                // Model envelope check:
                // If a pixel is in cleanImg, determine if it is model or background wall
                Bitmap heroComposite = new Bitmap(cleanImg);

                for (int y = 0; y < h; y++) {
                    for (int x = 0; x < w; x++) {
                        Color tc = textLayer.GetPixel(x, y);
                        if (tc.A > 0) {
                            // Check if this pixel is foreground model:
                            bool isModelPixel = false;

                            // Model horizontal envelope: x between 255 and 520, y between 46 and 414
                            if (x >= 255 && x <= 520 && y >= 46) {
                                // Compute distance from clean background wall
                                double nx = x / 736.0;
                                double ny = y / 414.0;
                                double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                                double bgR = 0, bgG = 0, bgB = 0;
                                for (int k = 0; k < 6; k++) {
                                    bgR += coeffR[k] * basis[k];
                                    bgG += coeffG[k] * basis[k];
                                    bgB += coeffB[k] * basis[k];
                                }

                                Color c = cleanImg.GetPixel(x, y);
                                double dR = c.R - bgR;
                                double dG = c.G - bgG;
                                double dB = c.B - bgB;
                                double dist = Math.Sqrt(dR * dR + dG * dG + dB * dB);

                                // If color deviates significantly from background wall, it is the model!
                                if (dist > 18.0) {
                                    isModelPixel = true;
                                }
                            }

                            // If NOT model (it's wall/space): composite text onto background!
                            if (!isModelPixel) {
                                float alpha = tc.A / 255.0f;
                                Color baseC = cleanImg.GetPixel(x, y);
                                int r = (int)(tc.R * alpha + baseC.R * (1 - alpha));
                                int g = (int)(tc.G * alpha + baseC.G * (1 - alpha));
                                int b = (int)(tc.B * alpha + baseC.B * (1 - alpha));
                                heroComposite.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                            }
                        }
                    }
                }

                string outName = (textToRender == "EXPOZY") ? "hero_expozy_caps.jpg" : "hero_expozy_title.jpg";
                heroComposite.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\" + outName, ImageFormat.Jpeg);
                Console.WriteLine("Saved " + outName + " successfully!");
            }
        }
    }
}
