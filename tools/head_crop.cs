using System;
using System.Drawing;
using System.Drawing.Imaging;

class HeadCrop {
    static void Main() {
        string srcPath = @"C:\Users\sahil\.gemini\antigravity\brain\c31620a5-8856-40af-8230-d17a02bcd98c\.user_uploaded\media_1791884616807_31b4f24f.png";
        using (Bitmap src = new Bitmap(srcPath)) {
            Bitmap head = new Bitmap(100, 100);
            using (Graphics g = Graphics.FromImage(head)) {
                g.DrawImage(src, new Rectangle(0, 0, 100, 100), new Rectangle(320, 40, 100, 100), GraphicsUnit.Pixel);
            }
            head.Save(@"c:\Users\sahil\Projects\IT\Expozeee\tools\head_crop.png", ImageFormat.Png);
            Console.WriteLine("Saved head_crop.png");
        }
    }
}
