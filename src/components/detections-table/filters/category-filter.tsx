import { type Category } from "@/types";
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

interface CategoryFilterProps {
    value: Category;
    onChange: (value: Category) => void;
}

const categories: Category[] = [
    "execution_with_malicious_intent",
    "malicious_behavior_on_a_system",
    "unauthorized_data_access",
    "uncategorized",
    "unusual_login_or_user_activity",
    "unusual_software_activity"
]

export function CategoryFilter({ value, onChange }: CategoryFilterProps) {
    return (
        <Select value={value} onValueChange={onChange}>
            <SelectTrigger className="w-64">
                <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    <SelectLabel>Categories</SelectLabel>
                    {categories.map(service => (
                        <SelectItem key={service} value={service}>{formatValueForDisplay(service)}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>
    )
}
