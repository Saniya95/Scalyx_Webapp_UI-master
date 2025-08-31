import { ILead } from "@/types";

export const leadsData: Record<string, ILead[]> = {
    new: [
        {
            id: "ID129458",
            name: "Mike Johnson",
            avatar: "1",
            category: "Rings",
            priceRange: "Up to $3,000",
            probability: 50,
            waiting: "12h 34m",
            responsible: "Andy Cooper",
            description:
                "Yellow gold ring, size 7, with a total carat weight around 2. Something elegant but not too flashy",
        },
        {
            id: "ID039848",
            name: "Esther Howard",
            avatar: "2",
            category: "Grillz",
            priceRange: "Up to $12,000",
            probability: 70,
            waiting: "11h 23m",
            responsible: "Andy Cooper",
            description:
                "Magic Princess-Cut Diamond Three-Stone Engagement Ring 1 Ct Tw 10K Yellow Gold",
        },
        {
            id: "ID129460",
            name: "James Anderson",
            avatar: "3",
            category: "Chains",
            priceRange: "Up to $2,000",
            probability: 0,
            waiting: "21h 14m",
            responsible: "Andy Cooper",
            status: "dead",
            description:
                "Yellow gold ring, size 7, with a total carat weight around 2. Something elegant but not too flashy",
        },
    ],
    contact: [
        {
            id: "ID129458",
            name: "Cameron Williamson",
            avatar: "",
            category: "Rings",
            priceRange: "Up to $4,000",
            probability: 0,
            waiting: "43h 03m",
            responsible: "Andy Cooper",
            description:
                "Yellow gold ring, size 7, with a total carat weight around 2. Something elegant but not too flashy",
            status: "dead",
        },
    ],
    proposal: [
        {
            id: "ID129458",
            name: "Kathryn Murphy",
            avatar: "10",
            category: "Rings",
            priceRange: "Up to $3,000",
            probability: 50,
            waiting: "8h 12m",
            responsible: "Andy Cooper",
            description:
                "Yellow gold ring, size 7, with a total carat weight around 2. Something elegant but not too flashy",
        },
        {
            id: "ID039848",
            name: "Devon Lane",
            avatar: "2",
            category: "Grillz",
            priceRange: "Up to $12,000",
            probability: 70,
            waiting: "11h 56m",
            responsible: "Andy Cooper",
            description:
                "Magic Princess-Cut Diamond Three-Stone Engagement Ring 1 Ct Tw 10K Yellow Gold",
        },
    ],
    negotiation: [
        {
            id: "ID039848",
            name: "Arlene McCoy",
            avatar: "13",
            category: "Rings",
            priceRange: "Up to $3,000",
            probability: 50,
            waiting: "1h 29m",
            responsible: "Andy Cooper",
            description:
                "Magic Princess-Cut Diamond Three-Stone Engagement Ring 1 Ct Tw 10K Yellow Gold",
        },
    ],
    payment: [
        {
            id: "ID039848",
            name: "Marvin McKinney",
            avatar: "22",
            category: "Rings",
            priceRange: "Up to $3,000",
            probability: 50,
            waiting: "10h 04m",
            responsible: "Andy Cooper",
            description:
                "Magic Princess-Cut Diamond Three-Stone Engagement Ring 1 Ct Tw 10K Yellow Gold",
        },
    ],
};
