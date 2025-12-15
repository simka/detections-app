import { type Service } from "@/types";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { formatServiceName } from "@/lib/utils";

interface ServiceFilterProps {
    value: Service;
    onChange: (value: Service) => void;
}

const services: Service[] = [
    "defender_for_endpoint",
    "mcafee",
    "norton_antivirus",
    "sentinel"
]

export function ServiceFilter({ value, onChange }: ServiceFilterProps) {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-48">
                <SelectValue placeholder="Service" className="capitalize" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Services</SelectLabel>
                    {services.map(service => (
                        <SelectItem key={service} value={service}>{formatServiceName(service)}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
