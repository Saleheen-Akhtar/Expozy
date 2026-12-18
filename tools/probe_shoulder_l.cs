using System;
using System.Drawing;

class ProbeShoulderL {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            for (int y = 110; y <= 130; y += 5) {
                string s = "y=" + y + ": ";
                for (int x = 300; x <= 345; x += 5) {
                    Color c = bmp.GetPixel(x, y);
                    s += string.Format("({0}:{1},{2},{3}) ", x, c.R, c.G, c.B);
                }
                Console.WriteLine(s);
            }
        }
    }
}
