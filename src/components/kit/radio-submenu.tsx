import { DropdownMenuRadioGroup, DropdownMenuRadioItem, DropdownMenuSub, DropdownMenuSubContent, DropdownMenuSubTrigger } from "@/components/ui/dropdown-menu";

export type RadioOption<T extends string> = {value: T; label: string};

interface Props<T extends string> {
    label: string;
    value: T;
    options: RadioOption<T>[];
    onValueChange: (value: T) => void;
}

export default function RadioSubmenu<T extends string>({label, value, options, onValueChange}: Props<T>) {
    return(
        <DropdownMenuSub>
            <DropdownMenuSubTrigger>
                <span className="flex-1">{label}</span>
                <span className="pl-4 text-muted-foreground">
                    {options.find(o => o.value === value)?.label}
                </span>
            </DropdownMenuSubTrigger>
            <DropdownMenuSubContent>
                <DropdownMenuRadioGroup value={value} onValueChange={v => onValueChange(v as T)}>
                    {options.map(option => (
                        <DropdownMenuRadioItem
                            key={option.value}
                            value={option.value}
                            onSelect={e => e.preventDefault()}
                        >
                            {option.label}
                        </DropdownMenuRadioItem>
                    ))}
                </DropdownMenuRadioGroup>
            </DropdownMenuSubContent>
        </DropdownMenuSub>
    );
}