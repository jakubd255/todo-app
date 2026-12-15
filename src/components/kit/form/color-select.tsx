import SelectInput, { SelectInputProps } from "@/components/kit/form/select-input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export const COLORS = [
    {value: "#B8255F", name: "Cherry Red"},
    {value: "#DB4035", name: "Red"},
    {value: "#FF9933", name: "Orange"},
    {value: "#FAD000", name: "Yellow"},
    {value: "#AFB83B", name: "Olive Greem"},
    {value: "#7ECC49", name: "Apple Green"},
    {value: "#299438", name: "Green"},
    {value: "#6ACCBC", name: "Cyan"},
    {value: "#1492A8", name: "Teal"},
    {value: "#14AAF5", name: "Azure"},
    {value: "#96C3EB", name: "Light Blue"},
    {value: "#4073FF", name: "Blue"},
    {value: "#884DFF", name: "Grape"},
    {value: "#AF38EB", name: "Violet"},
    {value: "#EB96EB", name: "Lavender"},
    {value: "#E05194", name: "Pink"},
    {value: "#FF8D85", name: "Solmon"},
    {value: "#808080", name: "Charcoal"},
    {value: "#B8B8B8", name: "Light Gray"},
    {value: "#CCAC93", name: "Taupe"}
];

const options = COLORS.map(color => ({
    value: color.value,
    label: (
        <div className="flex gap-2 items-center">
            <div className="size-3 rounded-full" style={{backgroundColor: color.value}}/>
            {color.name}
        </div>
    )
}));

export type ColorSelectProps = Omit<SelectInputProps, "options" | "emptyLabel" | "groupLabel" | "selectFirst">;

export default function ColorSelect({placeholder = "Select color", className = "w-full", ...props}: ColorSelectProps) {
    return(
        <SelectInput
            options={options}
            placeholder={placeholder}
            className={className}
            {...props}
        />
    );
}