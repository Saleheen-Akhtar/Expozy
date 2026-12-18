using System;
using System.Drawing;

class TestLetterVsSuit {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("Testing letters vs suit color properties...");
            // Test letter 'T' (40, 100), letter 'i' (290, 100), letter 'l' (325, 100)
            Print(bmp, "Letter T", 40, 100);
            Print(bmp, "Letter i dot", 295, 60);
            Print(bmp, "Letter i stem", 295, 120);
            Print(bmp, "Letter l", 325, 100);
            Print(bmp, "Letter o", 430, 100);
            Print(bmp, "Letter M", 550, 100);

            // Test person suit & skin
            Print(bmp, "Chest shirt", 374, 160);
            Print(bmp, "Lapel left", 340, 180);
            Print(bmp, "Left sleeve", 270, 200);
            Print(bmp, "Left cuff", 280, 245);
            Print(bmp, "Left shoulder top", 310, 135);
            Print(bmp, "Trousers thigh", 320, 280);
            Print(bmp, "Trousers knee", 295, 320);
        }
    }

    static void Print(Bitmap bmp, string label, int x, int y) {
        Color c = bmp.GetPixel(x, y);
        int lum = (c.R + c.G + c.B) / 3;
        int diffRB = c.R - c.B;
        int diffRG = c.R - c.G;
        Console.WriteLine(string.Format("{0,-20} ({1,3},{2,3}) RGB({3,3},{4,3},{5,3}) | Lum={6,3} | R-B={7,2} | R-G={8,2}",
            label, x, y, c.R, c.G, c.B, lum, diffRB, diffRG));
    }
}
