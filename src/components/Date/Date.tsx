import React from 'react';
import classnames from 'classnames';

import { FadeIn, FadeInItem, FadeInStagger } from '../FadeIn';
import styles from './Date.module.scss';

interface IProps {
    className?: string;
}

const Date: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.date, className)}>
            <FadeIn delay={0.05}>
                <div className={styles.date__month}>
                    сентябрь
                </div>
            </FadeIn>

            <FadeInStagger className={styles.date__days} stagger={0.06} delayChildren={0.15}>
                {[...new Array(7)].map((_, index) => (
                    <FadeInItem key={index} direction="up" distance={20} duration={0.5}>
                        <div className={classnames(styles.date__day, {
                            [styles.date__day_active]: index === 3
                        })}>
                            <span>
                                {2 + index}
                            </span>
                        </div>
                    </FadeInItem>
                ))}
            </FadeInStagger>
        </div>
    );
};

export default Date;
