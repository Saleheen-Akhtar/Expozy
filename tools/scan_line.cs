using System;
using System.Drawing;

class ScanLine {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("--- Scan y=100 from x=0 to 736 step 10 ---");
            for (int x = 0; x < bmp.Width; x += 15) {
                Color c = bmp.GetPixel(x, 100);
                Console.WriteLine("x=" + x + ": (" + c.R + "," + c.G + "," + c.B + ")");
            }
        }
    }
}
