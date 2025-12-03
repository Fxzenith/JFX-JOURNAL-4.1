import * as React from 'react';
import { X, Plus } from 'lucide-react';

import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';

interface TagInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  tags: string[];
  setTags: React.Dispatch<React.SetStateAction<string[]>>;
  placeholder?: string;
  disabled?: boolean;
}

const TagInput = React.forwardRef<HTMLInputElement, TagInputProps>(
  ({ tags, setTags, placeholder, disabled, className, ...props }, ref) => {
    const [inputValue, setInputValue] = React.useState('');

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      setInputValue(e.target.value);
    };

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
      if (e.key === 'Enter' || e.key === ',' || e.key === ' ') {
        e.preventDefault();
        const newTag = inputValue.trim();
        if (newTag && !tags.includes(newTag)) {
          setTags([...tags, newTag]);
        }
        setInputValue('');
      } else if (e.key === 'Backspace' && inputValue === '' && tags.length > 0) {
        setTags(tags.slice(0, -1));
      }
    };

    const removeTag = (tagToRemove: string) => {
      setTags(tags.filter((tag) => tag !== tagToRemove));
    };

    return (
      <div className={cn('flex flex-wrap items-center gap-2', className)}>
        {tags.map((tag) => (
          <Badge key={tag} variant="secondary" className="pr-1 font-medium">
            {tag}
            <button
              type="button"
              className="ml-1 inline-flex h-3 w-3 items-center justify-center rounded-full bg-destructive text-destructive-foreground hover:bg-destructive/80"
              onClick={() => removeTag(tag)}
            >
              <X className="h-2 w-2" />
              <span className="sr-only">Remove {tag} tag</span>
            </button>
          </Badge>
        ))}
        <Input
          ref={ref}
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleInputKeyDown}
          placeholder={tags.length === 0 ? placeholder : ''}
          disabled={disabled}
          className="flex-1 min-w-[100px]"
          {...props}
        />
      </div>
    );
  }
);

TagInput.displayName = 'TagInput';

export { TagInput };
