
import { NavLink } from "react-router-dom";

export default function SidebarNavigationGroup({
    title,
    items = [],
    onNavigate,
}) {

    
    return (
        <div className="flex flex-col gap-1 px-3 py-2">
            {title && (
                <h3 className="px-2 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    {title}
                </h3>
            )}

            <nav className="flex flex-col gap-1">
                {items.map((item) => {
                    const content = (
                        <>
                            {item.icon}
                            <span className="min-w-0 flex-1 truncate text-left">
                                {item.label}
                            </span>
                        </>
                    );

                    const baseClass =
                        "flex w-full items-center gap-3 rounded-xl px-4 py-3 text-[14px] transition-all duration-150";
    

                    if (item.to) {
                        return (
                            <NavLink
                                key={item.label}
                                to={item.to}
                                end={item.end}
                                onClick={onNavigate}
                                className={({ isActive }) =>
                                     `${baseClass} ${
                                        isActive
                                            ? "bg-emerald-500/10 text-emerald-400 font-medium"
                                            : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                                    }`
                                }
                            >
                                {content}
                            </NavLink>
                        );
                    }

                    return (
                        <button
                            key={item.label}
                            type="button"
                            onClick={() => {
                                item.onClick?.();
                                onNavigate?.();
                            }}
                            disabled={item.disabled}
                            className={`${baseClass} text-muted-foreground hover:bg-accent/10 hover:text-foreground disabled:opacity-50`}
                        >
                            {content}
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}
