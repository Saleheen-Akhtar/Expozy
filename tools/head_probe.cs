using System;
using System.Drawing;

class HeadProbe {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("--- Scan y=70 (hair/temple) ---");
            for (int x = 330; x <= 415; x++) {
                Color c = bmp.GetPixel(x, 70);
                Console.WriteLine("x=" + x + ": RGB(" + c.R + "," + c.G + "," + c.B + ")");
            }
            Console.WriteLine("--- Scan y=150 (shoulders) ---");
            for (int x = 250; x <= 490; x += 5) {
                Color c = bmp.GetPixel(x, 150);
                Console.WriteLine("x=" + x + ": RGB(" + c.R + "," + c.G + "," + c.B + ")");
            }
        }
    }
}
