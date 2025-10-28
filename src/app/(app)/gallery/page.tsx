"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/use-auth";
import { collection, query, orderBy, getDocs, doc, deleteDoc } from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import Image from "next/image";
import { Loader2, Trash2, Download, GalleryVertical, Info } from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
  } from "@/components/ui/alert-dialog"
import { useToast } from "@/hooks/use-toast";

interface Transformation {
    id: string;
    originalImage: string;
    transformedImage: string;
    style: string;
    createdAt: string;
}

export default function GalleryPage() {
    const { user } = useAuth();
    const { toast } = useToast();
    const [transformations, setTransformations] = useState<Transformation[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const fetchTransformations = async () => {
            if (!user) return;
            setIsLoading(true);
            try {
                const q = query(collection(db, "users", user.uid, "transformations"), orderBy("createdAt", "desc"));
                const querySnapshot = await getDocs(q);
                const fetchedData: Transformation[] = [];
                querySnapshot.forEach((doc) => {
                    fetchedData.push({ id: doc.id, ...doc.data() } as Transformation);
                });
                setTransformations(fetchedData);
            } catch (error) {
                console.error("Error fetching transformations: ", error);
                toast({ variant: "destructive", title: "Error", description: "Could not load your gallery."})
            } finally {
                setIsLoading(false);
            }
        };

        fetchTransformations();
    }, [user, toast]);

    const handleDelete = async (id: string) => {
        if (!user) return;
        try {
            await deleteDoc(doc(db, "users", user.uid, "transformations", id));
            setTransformations(transformations.filter(t => t.id !== id));
            toast({ title: "Success", description: "Transformation deleted." });
        } catch (error) {
            console.error("Error deleting transformation: ", error);
            toast({ variant: "destructive", title: "Error", description: "Could not delete transformation."})
        }
    }
    
    const handleDownload = (imageUrl: string) => {
        const link = document.createElement('a');
        link.href = imageUrl;
        link.download = `transformed-image-${Date.now()}.png`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };

    if (isLoading) {
        return (
            <div className="flex justify-center items-center h-64">
                <Loader2 className="w-12 h-12 animate-spin text-primary" />
            </div>
        )
    }

    return (
        <div className="space-y-8">
            <header>
                <h1 className="font-headline text-3xl font-bold md:text-4xl">Your Transformation Gallery</h1>
                <p className="text-muted-foreground mt-2">Browse, download, and manage your past designs.</p>
            </header>

            {transformations.length === 0 ? (
                <Alert>
                    <GalleryVertical className="h-4 w-4" />
                    <AlertTitle>Your gallery is empty!</AlertTitle>
                    <AlertDescription>
                        You haven&apos;t transformed any images yet. Go to the Transform page to get started.
                    </AlertDescription>
                </Alert>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {transformations.map((item) => (
                        <Card key={item.id} className="overflow-hidden group relative">
                            <CardContent className="p-0">
                                <div className="aspect-square relative">
                                    <Image src={item.transformedImage} alt={`Transformation in ${item.style} style`} layout="fill" objectFit="cover" />
                                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                                        <Button size="icon" variant="secondary" onClick={() => handleDownload(item.transformedImage)}>
                                            <Download className="w-5 h-5"/>
                                        </Button>
                                        <AlertDialog>
                                            <AlertDialogTrigger asChild>
                                                <Button size="icon" variant="destructive">
                                                    <Trash2 className="w-5 h-5"/>
                                                </Button>
                                            </AlertDialogTrigger>
                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. This will permanently delete this transformation from your gallery.
                                                </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction onClick={() => handleDelete(item.id)} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-semibold">{item.style}</h3>
                                    <p className="text-sm text-muted-foreground">
                                        {format(new Date(item.createdAt), 'MMM d, yyyy')}
                                    </p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
