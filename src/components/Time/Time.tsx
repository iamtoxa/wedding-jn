import React from 'react';
import classnames from 'classnames';

import styles from './Time.module.scss';

interface IProps {
    className?: string;
}

const Time: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.time, className)}>

        </div>
    );
};

export default Time;
