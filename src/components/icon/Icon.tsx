import { type FC } from 'react'

import classNames from 'classnames';

interface IProps {
    src: string;
    className?: string;
}

const Icon: FC<IProps> = ({
    src,
    className,
}) => {
    return (
        <div
            className={classNames(className, 'block shrink-0')}
            style={{
                maskImage: `url(${src})`,
                WebkitMaskImage: `url(${src})`,
                WebkitMaskSize: 'contain',
                maskRepeat: 'no-repeat',
                maskPosition: 'center',
                maskSize: 'contain',
                background: 'currentColor'
            }}
        />
    )
}

export default Icon;