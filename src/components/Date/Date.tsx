import React from 'react';
import classnames from 'classnames';

import styles from './Date.module.scss';

interface IProps {
    className?: string;
}

const Date: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.date, className)}>
            <div className={styles.date__month}>
                сентябрь
            </div>
            <div className={styles.date__days}>
                {[...new Array(7)].map((_, index) => (
                    <div className={classnames(styles.date__day, {
                        [styles.date__day_active]: index === 3
                    })}>
                        <span>
                            {2 + index}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Date;
