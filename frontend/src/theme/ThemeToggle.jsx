import React from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "./ThemeContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const ThemeToggle = React.forwardRef(
  (
    {
      className,
      onClick,
      onToggleTheme,
      isDarkMode: isDarkModeProp,
      variant = "ghost",
      size = "icon",
      iconClassName,
      id = "theme-toggle-btn",
      title,
      "aria-label": ariaLabel,
      ...props
    },
    ref
  ) => {
    const { isDarkMode: contextDark, toggleTheme } = useTheme();
    const effectiveDark = isDarkModeProp !== undefined ? isDarkModeProp : contextDark;

    const handleClick = () => {
      if (onClick) onClick();
      else if (onToggleTheme) onToggleTheme();
      else toggleTheme();
    };

    const labelText = effectiveDark ? "Switch to light mode" : "Switch to dark mode";

    return (
      <Button
        ref={ref}
        type="button"
        id={id}
        variant={variant}
        size={size}
        onClick={handleClick}
        className={cn(
          "relative flex items-center justify-center transition-colors cursor-pointer shrink-0",
          effectiveDark ? "text-muted-foreground hover:text-primary" : "text-muted-foreground hover:text-foreground",
          className
        )}
        title={title || labelText}
        aria-label={ariaLabel || labelText}
        {...props}
      >
        {effectiveDark ? (
          <Sun className={cn("w-4 h-4 text-amber-500 dark:text-amber-400", iconClassName)} />
        ) : (
          <Moon className={cn("w-4 h-4 text-slate-700 dark:text-slate-300", iconClassName)} />
        )}
      </Button>
    );
  }
);

ThemeToggle.displayName = "ThemeToggle";

export default ThemeToggle;
