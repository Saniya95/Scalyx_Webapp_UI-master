import Image from "next/image";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface Country {
    name: string;
    flag: string;
}

interface Props {
    countries: Country[];
    selected: Country;
    onSelect: (country: Country) => void;
}

const CountrySelect = ({ countries, selected, onSelect }: Props) => {
    return (
        <Select
            onValueChange={(value) => {
                const country = countries.find((c) => c.name === value);
                if (country) onSelect(country);
            }}
            value={selected?.name}
        >
            <SelectTrigger className="w-40 h-10 rounded-lg flex items-center justify-between gap-2">
                <SelectValue>
                    <div className="flex items-center gap-2 h-10">
                        <span>{selected?.name}</span>
                        {selected && (
                            <Image
                                src={`/media/flags/${selected.flag}`}
                                width={20}
                                height={20}
                                alt={`${selected.name} flag`}
                                className="rounded-full -mt-1"
                            />
                        )}
                    </div>
                </SelectValue>
            </SelectTrigger>

            <SelectContent className="w-40">
                {countries.map((country) => (
                    <SelectItem
                        key={country.name}
                        value={country.name}
                        className="flex items-center justify-between gap-2"
                    >
                        <div className="flex items-center justify-between gap-2 w-full">
                            <p className="w-[100px]">{country.name}</p>
                            <Image
                                src={`/media/flags/${country.flag}`}
                                width={20}
                                height={20}
                                alt={`${country.name} flag`}
                                className="rounded-full"
                            />
                        </div>
                    </SelectItem>
                ))}
            </SelectContent>
        </Select>
    );
};

export default CountrySelect;
