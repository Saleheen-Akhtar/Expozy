using System;
using System.Drawing;
using System.Drawing.Imaging;

class GenerateUltimateCutout {
    static void Main() {
        string srcPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            int w = src.Width;
            int h = src.Height;
            Bitmap cutout = new Bitmap(w, h, PixelFormat.Format32bppArgb);

            byte[,] alpha = new byte[w, h];

            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    Color c = src.GetPixel(x, y);

                    // 1. Outside global bounds
                    if (y < 42 || y > 413 || x < 215 || x > 540) {
                        alpha[x, y] = 0;
                        continue;
                    }

                    // 2. Zone-based letter and background elimination
                    // Head zone: y in [42..122]
                    if (y <= 122 && (x < 344 || x > 404)) {
                        alpha[x, y] = 0; // Removes letters 'i', 'l', 'o', 'r' around head
                        continue;
                    }

                    // Neck / collar zone: y in [123..136]
                    if (y > 122 && y <= 136 && (x < 334 || x > 410)) {
                        alpha[x, y] = 0; // Removes letters 'l' and 'o' around neck
                        continue;
                    }

                    // Shoulder slope zone: y in [137..152]
                    if (y > 136 && y <= 152 && (x < 282 || x > 462)) {
                        alpha[x, y] = 0; // Removes stem of 'i' and letter 'M'
                        continue;
                    }

                    // Torso & legs: y in [153..375]
                    if (y > 152 && y <= 375 && (x < 252 || x > 515)) {
                        alpha[x, y] = 0; // Removes letter 'M' and background
                        continue;
                    }

                    // Center opening under chair: y in [276..370], x in [346..394]
                    if (y >= 276 && y <= 370 && x >= 346 && x <= 394) {
                        // In this opening, check if it's wall background or thin chrome chair leg
                        // Wall background has (c.R - c.G) ~ 30..45 and c.R in [120..180]
                        bool isWallUnderChair = (c.R >= 120 && c.R <= 180 &&
                                                 c.G >= 90 && c.G <= 140 &&
                                                 c.B >= 60 && c.B <= 105 &&
                                                 Math.Abs((c.R - c.G) - 36) < 16);
                        if (isWallUnderChair) {
                            alpha[x, y] = 0;
                            continue;
                        }
                    }

                    // Shoes & floor zone: y > 370
                    if (y > 370) {
                        bool isLeftShoe = (x >= 220 && x <= 312);
                        bool isRightShoe = (x >= 452 && x <= 540);
                        if (!isLeftShoe && !isRightShoe) {
                            alpha[x, y] = 0; // Floor between shoes
                            continue;
                        }
                    }

                    // 3. Wall Background Removal
                    // Studio wall color profile:
                    // Warm brown gradient: R ~ 118-170, G ~ 82-132, B ~ 50-94
                    // with (R - G) ~ 36 (+/- 14) and (G - B) ~ 36 (+/- 14)
                    bool isWall = false;
                    if (y < 360) {
                        if (c.R >= 115 && c.R <= 172 &&
                            c.G >= 80 && c.G <= 132 &&
                            c.B >= 48 && c.B <= 94 &&
                            Math.Abs((c.R - c.G) - 36) <= 14 &&
                            Math.Abs((c.G - c.B) - 36) <= 14) {
                            isWall = true;
                        }
                    } else {
                        // Floor (y >= 360):
                        if (c.R >= 190 && c.G >= 155 && c.B >= 125) {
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

            // 4. Smooth Alpha & Antialiasing
            for (int y = 0; y < h; y++) {
                for (int x = 0; x < w; x++) {
                    if (alpha[x, y] == 0) {
                        // Contact shadow on floor under shoes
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

                        // Antialiasing: check 8 neighbors
                        int neighbors = 0;
                        for (int sy = -1; sy <= 1; sy++) {
                            for (int sx = -1; sx <= 1; sx++) {
                                int cx = x + sx; int cy = y + sy;
                                if (cx >= 0 && cx < w && cy >= 0 && cy < h && alpha[cx, cy] > 0) {
                                    neighbors++;
                                }
                            }
                        }

                        byte a = 255;
                        if (neighbors < 8) {
                            a = (byte)(neighbors * 28 + 31);
                        }
                        cutout.SetPixel(x, y, Color.FromArgb(a, c.R, c.G, c.B));
                    }
                }
            }

            cutout.Save(@"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\hero_character_standalone.png", ImageFormat.Png);
            Console.WriteLine("Saved ultimate hero_character_standalone.png successfully!");
        }
    }
}
