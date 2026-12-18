using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;

class CreateExpozyHero {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;

            // 1. Create clean background plate
            Bitmap bgPlate = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (Graphics gBg = Graphics.FromImage(bgPlate)) {
                gBg.SmoothingMode = SmoothingMode.HighQuality;
                gBg.InterpolationMode = InterpolationMode.HighQualityBicubic;

                // Base studio gradient: warm tan/camel cove wall down to floor
                // Top wall: RGB(140, 102, 66)
                // Middle wall: RGB(165, 128, 92)
                // Floor cove (y=365): RGB(185, 150, 115)
                // Floor base (y=414): RGB(212, 180, 148)
                using (LinearGradientBrush lgb = new LinearGradientBrush(
                    new Point(0, 0), new Point(0, h),
                    Color.FromArgb(255, 140, 103, 68), Color.FromArgb(255, 215, 182, 150))) {
                    
                    ColorBlend cb = new ColorBlend(4);
                    cb.Colors = new Color[] {
                        Color.FromArgb(255, 136, 99, 64),
                        Color.FromArgb(255, 160, 122, 85),
                        Color.FromArgb(255, 185, 150, 115),
                        Color.FromArgb(255, 215, 184, 152)
                    };
                    cb.Positions = new float[] { 0.0f, 0.55f, 0.88f, 1.0f };
                    lgb.InterpolationColors = cb;
                    gBg.FillRectangle(lgb, 0, 0, w, h);
                }

                // Add soft studio spotlight in center
                using (GraphicsPath path = new GraphicsPath()) {
                    path.AddEllipse(w * 0.15f, h * 0.05f, w * 0.70f, h * 0.85f);
                    using (PathGradientBrush pgb = new PathGradientBrush(path)) {
                        pgb.CenterColor = Color.FromArgb(40, 255, 240, 220);
                        pgb.SurroundColors = new Color[] { Color.FromArgb(0, 255, 240, 220) };
                        gBg.FillRectangle(pgb, 0, 0, w, h);
                    }
                }
            }

            // 2. Draw "Expozy" onto the background plate
            using (Graphics gText = Graphics.FromImage(bgPlate)) {
                gText.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
                gText.SmoothingMode = SmoothingMode.HighQuality;

                // Font: Bodoni MT or Georgia in high-fashion editorial styling
                // Height of "Tailor Me" was about 220px, baseline at y=230
                Font font = null;
                try {
                    font = new Font("Bodoni MT", 168, FontStyle.Regular, GraphicsUnit.Pixel);
                } catch {
                    font = new Font("Georgia", 168, FontStyle.Regular, GraphicsUnit.Pixel);
                }

                // Color: warm luxury ivory
                Color textColor = Color.FromArgb(255, 246, 239, 229);
                using (SolidBrush textBrush = new SolidBrush(textColor)) {
                    // Center the text "Expozy" horizontally
                    // Measure string
                    SizeF size = gText.MeasureString("Expozy", font);
                    float textX = (w - size.Width) / 2.0f;
                    float textY = 28.0f; // matches top serif of reference image

                    // Draw the text
                    gText.DrawString("Expozy", font, textBrush, new PointF(textX, textY));
                }
                font.Dispose();
            }

            // 3. Composite model on top of background + "Expozy"
            // We want to keep model pixels, and use bgPlate for background pixels
            Bitmap finalComposite = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color srcC = src.GetPixel(x, y);
                    Color bgC = bgPlate.GetPixel(x, y);

                    // Determine weight of model vs background
                    // Model envelope:
                    // Above y=46: background (weight=0)
                    // Left of x=220 (y > 360) or x=260 (y < 360): background
                    // Right of x=540 (y > 360) or x=490 (y < 360): background
                    float modelWeight = 0.0f;

                    if (y >= 46) {
                        // Check if within horizontal bounds of the model:
                        int minX = (y >= 360) ? 220 : ((y >= 140) ? 260 : 335);
                        int maxX = (y >= 360) ? 540 : ((y >= 140) ? 490 : 410);

                        if (x >= minX && x <= maxX) {
                            // Check if this pixel was part of the old "Tailor Me" text:
                            // If y < 240 and srcC is the bright cream text (R > 185, G > 160, B > 130),
                            // AND not part of the model's suit/skin:
                            bool isOldText = false;
                            
                            // Above shoulders (y < 135) outside head (x < 338 or x > 405):
                            if (y < 135 && (x < 338 || x > 405)) {
                                if (srcC.R > 185 && srcC.G > 160 && srcC.B > 130) isOldText = true;
                                else {
                                    // Background wall above shoulder
                                    isOldText = true; // Use new background here!
                                }
                            }
                            // Between chair and arm on left (x between 240 and 268):
                            else if (x < 268 && y < 260) {
                                isOldText = true;
                            }
                            // Outside left arm (x > 485):
                            else if (x > 485 && y < 260) {
                                isOldText = true;
                            }

                            if (!isOldText) {
                                modelWeight = 1.0f;
                            }
                        }
                    }

                    if (modelWeight >= 0.99f) {
                        finalComposite.SetPixel(x, y, srcC);
                    } else if (modelWeight <= 0.01f) {
                        finalComposite.SetPixel(x, y, bgC);
                    } else {
                        int r = (int)(srcC.R * modelWeight + bgC.R * (1 - modelWeight));
                        int g = (int)(srcC.G * modelWeight + bgC.G * (1 - modelWeight));
                        int b = (int)(srcC.B * modelWeight + bgC.B * (1 - modelWeight));
                        finalComposite.SetPixel(x, y, Color.FromArgb(255, r, g, b));
                    }
                }
            }

            finalComposite.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_expozy_composite.jpg", ImageFormat.Jpeg);
            Console.WriteLine("Saved hero_expozy_composite.jpg successfully!");
        }
    }
}
