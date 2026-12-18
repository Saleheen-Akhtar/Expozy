using System;
using System.Collections.Generic;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

class FitAndRenderExpozy {
    // Solve normal equations A^T * A * x = A^T * b using simple Gaussian elimination
    static double[] FitPolynomial(List<Point> pts, List<double> vals) {
        int n = pts.Count;
        int m = 6; // 1, x, y, x^2, y^2, x*y
        double[,] ata = new double[m, m];
        double[] atb = new double[m];

        for (int i = 0; i < n; i++) {
            double x = pts[i].X / 736.0;
            double y = pts[i].Y / 414.0;
            double[] basis = new double[] { 1.0, x, y, x * x, y * y, x * y };
            double v = vals[i];

            for (int r = 0; r < m; r++) {
                atb[r] += basis[r] * v;
                for (int c = 0; c < m; c++) {
                    ata[r, c] += basis[r] * basis[c];
                }
            }
        }

        // Gaussian elimination
        for (int i = 0; i < m; i++) {
            // Pivot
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

            // 1. Collect clean background sample points across wall and floor
            List<Point> pts = new List<Point>();
            List<double> rVals = new List<double>();
            List<double> gVals = new List<double>();
            List<double> bVals = new List<double>();

            for (int y = 0; y < 350; y += 12) {
                // Gap between T and a
                if (y >= 60 && y <= 120) {
                    pts.Add(new Point(115, y));
                }
                // Far left border (clean at y < 15 or y > 235)
                if (y < 15 || y > 235) {
                    for (int x = 5; x <= 220; x += 15) pts.Add(new Point(x, y));
                }
                // Gap between r and M
                if (y >= 40 && y <= 150) {
                    pts.Add(new Point(485, y));
                }
                // Far right border (clean at y < 15 or y > 235)
                if (y < 15 || y > 235) {
                    for (int x = 525; x <= 730; x += 15) pts.Add(new Point(x, y));
                }
            }

            foreach (Point p in pts) {
                Color c = src.GetPixel(p.X, p.Y);
                rVals.Add(c.R);
                gVals.Add(c.G);
                bVals.Add(c.B);
            }

            double[] coeffR = FitPolynomial(pts, rVals);
            double[] coeffG = FitPolynomial(pts, gVals);
            double[] coeffB = FitPolynomial(pts, bVals);

            Console.WriteLine(string.Format("Fitted 2D Studio Wall: R0={0:F1}, G0={1:F1}, B0={2:F1}", coeffR[0], coeffG[0], coeffB[0]));

            // 2. Generate pristine cleaned background image with "Tailor Me" removed
            Bitmap cleanImg = new Bitmap(src);

            // Text mask
            bool[,] isText = new bool[w, h];
            for (int y = 0; y < 240; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);

                    // Compute fitted background color
                    double nx = x / 736.0;
                    double ny = y / 414.0;
                    double[] basis = new double[] { 1.0, nx, ny, nx * nx, ny * ny, nx * ny };
                    double bgR = 0, bgG = 0, bgB = 0;
                    for (int k = 0; k < 6; k++) {
                        bgR += coeffR[k] * basis[k];
                        bgG += coeffG[k] * basis[k];
                        bgB += coeffB[k] * basis[k];
                    }

                    // Check if pixel is significantly brighter than fitted background
                    double diff = (c.R - bgR) + (c.G - bgG) + (c.B - bgB);

                    // Left background: x < 265
                    if (x < 265 && diff > 35 && c.R > 155) isText[x, y] = true;
                    // Right background: x > 490
                    else if (x > 490 && diff > 35 && c.R > 155) isText[x, y] = true;
                    // Letter above head: y < 45
                    else if (y < 45 && diff > 35 && c.R > 155) isText[x, y] = true;
                    // Letter 'l' above left shoulder: x in [265..325], y in [45..135]
                    else if (x >= 265 && x <= 325 && y >= 45 && y <= 135 && diff > 60 && c.R > 195) isText[x, y] = true;
                    // Letter 'r' above right shoulder: x in [415..490], y in [45..135]
                    else if (x >= 415 && x <= 490 && y >= 45 && y <= 135 && diff > 60 && c.R > 195) isText[x, y] = true;
                }
            }

            // Dilate mask by 3 pixels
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

            // Inpaint masked pixels with analytical studio background + camera film grain
            Random rnd = new Random(1337);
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

            cleanImg.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\pristine_clean_base.png", ImageFormat.Png);
            Console.WriteLine("Saved pristine_clean_base.png");

            // 3. Now let's draw "Expozy" onto the background behind the model!
            // First, render the text "Expozy" onto a separate layer
            Bitmap textLayer = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (Graphics g = Graphics.FromImage(textLayer)) {
                g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
                g.SmoothingMode = SmoothingMode.HighQuality;

                Font font = null;
                try {
                    font = new Font("Bodoni MT", 195, FontStyle.Regular, GraphicsUnit.Pixel);
                } catch {
                    font = new Font("Georgia", 195, FontStyle.Regular, GraphicsUnit.Pixel);
                }

                // Warm silk ivory matching reference image:
                Color textColor = Color.FromArgb(255, 246, 239, 229);
                using (SolidBrush brush = new SolidBrush(textColor)) {
                    // Let's measure and draw "Expozy"
                    // In reference image, letters spanned from x~10 to x~725
                    // Let's draw with appropriate tracking / letter spacing:
                    // We can draw individual letters or string:
                    string text = "Expozy";
                    SizeF sz = g.MeasureString(text, font);
                    float startX = (w - sz.Width) / 2.0f;
                    float startY = 16.0f;

                    g.DrawString(text, font, brush, new PointF(startX, startY));
                }
                font.Dispose();
            }

            // 4. Composite:
            // Where is the model?
            // The model is foreground!
            // For every pixel:
            // If the pixel is textLayer (alpha > 0):
            // Check if that pixel is occluded by the model:
            // The model is inside x in [270..485] and y in [46..414]:
            // Hair (x in 340..405, y in 46..125) -> Occluded by model!
            // Torso / Suit (x in 275..480, y in 125..260) -> Occluded by model!
            // Chair & Legs (x in 260..510, y in 260..414) -> Occluded by model!
            // Outside of the model: composite textLayer ON TOP of pristine_clean_base!
            
            Bitmap heroResult = new Bitmap(cleanImg);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color tc = textLayer.GetPixel(x, y);
                    if (tc.A > 0) {
                        // Check if occluded by model:
                        bool occluded = false;

                        // Head & Hair
                        if (y >= 46 && y <= 130 && x >= 338 && x <= 408) occluded = true;
                        // Torso / Blazer / Arms
                        else if (y > 130 && y <= 260 && x >= 275 && x <= 480) occluded = true;
                        // Chair / Trousers / Legs
                        else if (y > 260 && x >= 255 && x <= 515) occluded = true;

                        if (!occluded) {
                            float alpha = tc.A / 255.0f;
                            Color baseC = cleanImg.GetPixel(x, y);
                            int r = (int)(tc.R * alpha + baseC.R * (1 - alpha));
                            int g = (int)(tc.G * alpha + baseC.G * (1 - alpha));
                            int b = (int)(tc.B * alpha + baseC.B * (1 - alpha));
                            heroResult.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                        }
                    }
                }
            }

            heroResult.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_expozy_final.jpg", ImageFormat.Jpeg);
            Console.WriteLine("Saved hero_expozy_final.jpg successfully!");
        }
    }
}
