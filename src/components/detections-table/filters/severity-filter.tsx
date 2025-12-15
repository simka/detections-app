import { type SeverityLevel } from "@/types";
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { formatValueForDisplay } from "@/lib/utils";

interface SeverityFilterProps {
    value: SeverityLevel;
    onChange: (value: SeverityLevel) => void;
}

const severities: SeverityLevel[] = ['high', 'low']

export function SeverityFilter({ value, onChange }: SeverityFilterProps) {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-32">
                <SelectValue placeholder="Severity" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Severity levels</SelectLabel>
                    {severities.map(severity => (
                        <SelectItem key={severity} value={severity}>{formatValueForDisplay(severity)}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
