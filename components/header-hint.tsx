import React from 'react'
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from '@/lib/utils';

const headerHintVariants = cva(
    "mb-6 p-4 rounded-md",
    {
        variants: {
            variant: {
                soundcloud: 'bg-orange-50 border border-orange-200 text-orange-700',
                youtube: 'bg-blue-50 border border-blue-200 text-blue-700'
            },
        },
        defaultVariants: {
            variant: 'soundcloud'
        }
    }
)

export type HeaderHintVariants = VariantProps<typeof headerHintVariants>

interface HeaderHintProps extends HeaderHintVariants {
    title: string;
    description: string;
}



export default function HeaderHint(
    { title, description, variant }: HeaderHintProps
) {
    return (
        <>
            <h1 className="text-2xl font-bold mb-6">
                {title}
            </h1>

            {/* Enhanced Download Notice */}
            <div className={cn(headerHintVariants({ variant }))}>
                <p className="text-sm">
                    ⭐ <strong>Smart Input:</strong> {description}
                </p>
            </div>
        </>
    )
}
