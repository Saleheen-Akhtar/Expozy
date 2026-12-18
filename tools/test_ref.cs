using System;
using System.Drawing;

class TestRef {
    static void Main() {
        string refPath = @"c:\Users\sahil\Projects\IT\Expozeee\assets\hero\reference_hero_uploaded.png";
        using (Bitmap bmp = new Bitmap(refPath)) {
            Console.WriteLine("Image dimensions: " + bmp.Width + "x" + bmp.Height);
            Console.WriteLine("Pixel (10, 10): " + bmp.GetPixel(10, 10));
            Console.WriteLine("Pixel (368, 60): " + bmp.GetPixel(368, 60));
            Console.WriteLine("Pixel (374, 90): " + bmp.GetPixel(374, 90));
            Console.WriteLine("Pixel (374, 180): " + bmp.GetPixel(374, 180));
            Console.WriteLine("Pixel (50, 150): " + bmp.GetPixel(50, 150)); // on letter T
        }
    }
}
