import type { ReactNode } from 'react';

interface HeadingTwoProps {
  children: ReactNode;
}

function HeadingTwo({children}: HeadingTwoProps) {

    return(
        <>
            <h2 className="heading-two">{children}</h2>
        </>
    )
}

export default HeadingTwo;