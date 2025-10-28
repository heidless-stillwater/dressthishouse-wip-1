"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { aiImageTransformation, AiImageTransformationOutput } from "@/ai/flows/ai-image-transformation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles, Download } from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/hooks/use-auth";
import { addDoc, collection } from "firebase/firestore";
import { db } from "@/lib/firebase/config";

const transformSchema = z.object({
  interiorStyle: z.string().min(1, "Please select a style."),
  furnitureOptions: z.string().optional(),
  colorScheme: z.string().optional(),
});

type TransformFormData = z.infer<typeof transformSchema>;

const interiorStyles = ["Modern", "Minimalist", "Rustic", "Industrial", "Bohemian", "Coastal", "Farmhouse", "Mid-Century Modern"];

export default function TransformPage() {
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [transformedImage, setTransformedImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

  const form = useForm<TransformFormData>({
    resolver: zodResolver(transformSchema),
  });
  
  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result as string);
        setTransformedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (!transformedImage) return;
    const link = document.createElement('a');
    link.href = transformedImage;
    link.download = `transformed-image-${Date.now()}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  async function onSubmit(data: TransformFormData) {
    if (!originalImage) {
      toast({
        variant: "destructive",
        title: "No Image",
        description: "Please upload an image to transform.",
      });
      return;
    }

    setIsLoading(true);
    setTransformedImage(null);
    try {
      const result: AiImageTransformationOutput = await aiImageTransformation({
        photoDataUri: originalImage,
        interiorStyle: data.interiorStyle,
        furnitureOptions: data.furnitureOptions || 'No specific furniture changes',
        colorScheme: data.colorScheme || 'No specific color scheme',
      });
      
      setTransformedImage(result.transformedPhotoDataUri);
      
      // Save to Firestore
      if (user) {
        await addDoc(collection(db, "users", user.uid, "transformations"), {
          userId: user.uid,
          originalImage, // Storing as data URI for simplicity. In production, upload to Storage and save URL.
          transformedImage: result.transformedPhotoDataUri,
          style: data.interiorStyle,
          createdAt: new Date().toISOString(),
        });
      }

      toast({
        title: "Transformation Complete!",
        description: "Your new design is ready.",
      });

    } catch (error) {
      console.error(error);
      toast({
        variant: "destructive",
        title: "Transformation Failed",
        description: "Something went wrong. Please try again.",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-headline text-3xl font-bold md:text-4xl">AI Transformation Studio</h1>
        <p className="text-muted-foreground mt-2">Upload your room's photo and watch the magic happen.</p>
      </header>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardContent className="p-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <FormLabel>1. Upload Your Image</FormLabel>
                    <Input type="file" accept="image/png, image/jpeg, image/webp" onChange={handleFileChange} disabled={isLoading} />
                    <p className="text-xs text-muted-foreground">Supports PNG, JPG, WebP.</p>
                </div>
                
                <FormField
                  control={form.control}
                  name="interiorStyle"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>2. Select Interior Style</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value} disabled={isLoading}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="e.g., Modern, Minimalist" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {interiorStyles.map(style => <SelectItem key={style} value={style}>{style}</SelectItem>)}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="furnitureOptions"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>3. Furniture Options (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Replace the sofa with a leather one, remove the coffee table." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="colorScheme"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>4. Color Scheme (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., Earth tones, blue and white" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full" disabled={isLoading || !originalImage} size="lg">
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Sparkles className="mr-2 h-4 w-4" />}
                  Transform Image
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        <div className="space-y-4">
            <h2 className="font-headline text-2xl font-semibold text-center">Result</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="aspect-square border rounded-lg bg-muted/30 flex items-center justify-center p-2">
                    {originalImage ? (
                        <Image src={originalImage} alt="Original" width={500} height={500} className="rounded-md object-contain max-h-full"/>
                    ) : <p className="text-muted-foreground text-center p-4">Your original image will appear here.</p>}
                </div>

                <div className="aspect-square border rounded-lg bg-muted/30 flex items-center justify-center p-2 relative">
                    {isLoading && <Loader2 className="h-10 w-10 animate-spin text-primary" />}
                    {!isLoading && transformedImage && (
                        <Image src={transformedImage} alt="Transformed" width={500} height={500} className="rounded-md object-contain max-h-full"/>
                    )}
                    {!isLoading && !transformedImage && <p className="text-muted-foreground text-center p-4">Your transformed image will appear here after processing.</p>}
                </div>
            </div>
            {transformedImage && !isLoading && (
              <Button onClick={handleDownload} className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download Transformed Image
              </Button>
            )}
        </div>
      </div>
    </div>
  );
}
