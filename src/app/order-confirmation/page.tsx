import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import Link from "next/link";

export default function OrderConfirmationPage() {
    return (
        <div className="container mx-auto flex items-center justify-center flex-grow py-12">
            <Card className="w-full max-w-lg text-center">
                <CardHeader>
                    <div className="mx-auto bg-green-100 rounded-full p-4 w-fit">
                        <CheckCircle className="h-16 w-16 text-accent" />
                    </div>
                    <CardTitle className="text-3xl font-bold mt-6">Order Confirmed!</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                        Thank you for your purchase. Your order has been placed and the supplier has been notified. You will receive an email confirmation shortly.
                    </p>
                    <Button asChild size="lg" className="mt-4">
                        <Link href="/">
                            Continue Shopping
                        </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
    )
}
