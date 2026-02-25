export default function Footer() {
    return (
        <footer className="py-12 text-center border-t border-light-grey bg-cream">
            <p className="font-serif text-dark-teal text-lg mb-1">
                Zaiba
            </p>
            <p className="text-sm text-warm-grey mb-4">
                Psychology Student &middot; Research Scholar
            </p>
            <p className="text-xs text-warm-grey/70">
                &copy; {new Date().getFullYear()} &mdash; Perceived Stress and Coping Mechanisms of Adults in the Medical Field
            </p>
        </footer>
    );
}
