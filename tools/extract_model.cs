using System;
using System.Drawing;
using System.Drawing.Imaging;

class ExtractModel {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            // Let's create an alpha mask for the model
            // 0 = transparent background, 255 = foreground model
            byte[,] alpha = new byte[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);

                    // 1. Definite background regions
                    if (y < 45 || x < 210 || x > 550) {
                        alpha[x, y] = 0;
                        continue;
                    }

                    // 2. Check if this pixel is inside the model silhouette:
                    // Let's sample the background color at (x, y) if it were clean background
                    // In the clean areas, background is warm brown:
                    // R: ~125-155, G: ~90-115, B: ~55-75 (for y < 360)
                    // Floor (y >= 360): R: ~190-215, G: ~160-185, B: ~130-155
                    
                    // Is this pixel part of the model?
                    // Model elements:
                    // Hair: R < 90, G < 70, B < 60
                    // Face/Skin: R > 150, G > 100, B > 70 with distinct skin tone
                    // Suit: R > 180, G > 155, B > 125 (lighter than wall)
                    // Chair dark upholstery: R < 70
                    // Chrome tubes: specular or dark reflections
                    // Pants: R > 170, G > 145, B > 115
                    // Shoes/Socks: R < 60
                    // Floor shadow: floor is darkened (R < 170, G < 140, B < 110)

                    // Also check for remnants of "Tailor Me" letters that might be in the bounding box:
                    // The letter 'r' is to the right of head: x in [405..485], y in [45..130]
                    // If a pixel in that area is the cream text (R > 200, G > 175, B > 145) and not skin/hair:
                    if (x >= 405 && x <= 485 && y >= 45 && y <= 130) {
                        // Letter 'r'
                        if (c.R > 200 && c.G > 175 && c.B > 145) {
                            alpha[x, y] = 0; // It's the background letter 'r'!
                            continue;
                        }
                    }

                    // The letter 'i' and 'l' to the left of arm: x in [240..305], y in [45..160]
                    if (x >= 240 && x <= 305 && y >= 45 && y <= 160) {
                        if (c.R > 200 && c.G > 175 && c.B > 145) {
                            alpha[x, y] = 0; // It's letter 'i' or 'l'!
                            continue;
                        }
                    }

                    // The letter 'o' loop near torso: x in [325..365], y in [105..150]
                    // Look at the image: is 'o' visible?
                    // In 'Tailor Me', 'o' is between l and r.
                    // The model's head and neck are at x in [340..400].

                    // Let's check if the pixel matches the background wall color
                    // Background wall has: R in [120..165], G in [85..125], B in [50..85]
                    // and R > G > B, with (R - G) ~ 30..40 and (G - B) ~ 30..40
                    bool isWall = false;
                    if (y < 360) {
                        // Check color similarity to the background wall at this height
                        if (c.R >= 115 && c.R <= 170 &&
                            c.G >= 80 && c.G <= 130 &&
                            c.B >= 48 && c.B <= 92 &&
                            Math.Abs((c.R - c.G) - 36) < 18 &&
                            Math.Abs((c.G - c.B) - 36) < 18) {
                            isWall = true;
                        }
                    } else {
                        // Floor (y >= 360):
                        // Clean floor has R in [200..225], G in [165..190], B in [135..160]
                        if (c.R >= 195 && c.G >= 160 && c.B >= 130 &&
                            (x < 225 || (x > 320 && x < 445 && y > 400) || x > 540)) {
                            isWall = true;
                        }
                    }

                    if (isWall) {
                        alpha[x, y] = 0;
                    } else {
                        alpha[x, y] = 255;
                    }
                }
            }

            // Apply alpha to cutout
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);
                    cutout.SetPixel(x, y, Color.FromArgb(alpha[x, y], c.R, c.G, c.B));
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\tools\test_cutout.png", ImageFormat.Png);
            Console.WriteLine("Saved test_cutout.png");
        }
    }
}
