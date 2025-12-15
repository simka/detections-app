import { AlertCircleIcon } from "lucide-react"
import {
    Alert,
    AlertDescription,
    AlertTitle,
} from "@/components/ui/alert"
import { Button } from "@/components/ui/button"


interface DetectionsErrorProps {
    onRetry: () => void;
}

export function DetectionsError({ onRetry }: DetectionsErrorProps) {
    return (

        <Alert variant="destructive">
            <AlertCircleIcon />
            <AlertTitle>Unable to fetch detections</AlertTitle>
            <AlertDescription>
                <p>Oops! Seems like there was an error on our side. Please try again using the button below.</p>
                <Button className="mt-3" variant="outline" size="lg" onClick={onRetry}>Try again</Button>
            </AlertDescription>
        </Alert>
    )
}