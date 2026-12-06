import type { ReactNode } from 'react';

interface EyebrowProps {
  children: ReactNode;
}

function HeadingEyebrow({children}: EyebrowProps) {

    return(
        <>
            <h2 className="heading-eyebrow">{children}</h2>
        </>
    )
}

export default HeadingEyebrow;