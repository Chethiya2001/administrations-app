import { Download, Filter, Plus } from 'lucide-react';
import { Button } from './button';
import { SearchInput } from './search-input';
import { Select } from './select';

interface FilterBarProps {
    searchPlaceholder?: string;
    filters?: { label: string; options: { value: string; label: string }[] }[];
    onAdd?: () => void;
    addLabel?: string;
    showExport?: boolean;
}

export function FilterBar({
    searchPlaceholder = 'Search...',
    filters = [],
    onAdd,
    addLabel = 'Add New',
    showExport = true,
}: FilterBarProps) {
    return (
        <div className="mb-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-1 flex-col gap-3 sm:flex-row sm:items-center">
                <SearchInput placeholder={searchPlaceholder} className="sm:max-w-xs" />
                {filters.map((filter) => (
                    <Select
                        key={filter.label}
                        options={filter.options}
                        className="sm:w-40"
                        aria-label={filter.label}
                    />
                ))}
                <Button variant="secondary" size="md">
                    <Filter className="h-4 w-4" />
                    More Filters
                </Button>
            </div>
            <div className="flex items-center gap-2">
                {showExport && (
                    <Button variant="secondary">
                        <Download className="h-4 w-4" />
                        Export
                    </Button>
                )}
                {onAdd !== undefined && (
                    <Button onClick={onAdd}>
                        <Plus className="h-4 w-4" />
                        {addLabel}
                    </Button>
                )}
            </div>
        </div>
    );
}
