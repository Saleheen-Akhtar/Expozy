using System;
using System.Drawing;

class ProbeShoulder {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("--- Left Shoulder scan y=135 ---");
            for (int x = 300; x <= 340; x++) {
                Color c = bmp.GetPixel(x, 135);
                Console.WriteLine("x=" + x + ": RGB(" + c.R + "," + c.G + "," + c.B + ")");
            }
            Console.WriteLine("--- Left Shoulder scan y=145 ---");
            for (int x = 280; x <= 330; x++) {
                Color c = bmp.GetPixel(x, 145);
                Console.WriteLine("x=" + x + ": RGB(" + c.R + "," + c.G + "," + c.B + ")");
            }
        }
    }
}
