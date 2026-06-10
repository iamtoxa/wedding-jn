import React from 'react';
import classnames from 'classnames';

import Image from '../image';

import styles from './Footer.module.scss';

interface IProps {
    className?: string;
}

const Footer: React.FC<IProps> = ({
    className
}) => {
    return (
        <div className={classnames(styles.footer, className)}>
            <Image
                className={styles.footer__start}
                src='/images/footer/start.svg'
                alt=''
            />

            <Image
                className={styles.footer__image}
                src='/images/footer/image.png'
                alt=''
            />

            <div className={styles.footer__endWrapper}>
                <Image
                    className={styles.footer__end}
                    src='/images/footer/end.svg'
                    alt=''
                />

                <div className={styles.footer__text}>
                    <span>
                        с нетерпением
                    </span>
                    <div className={styles.footer__date}>
                        <Image
                            className={styles.footer__dateBg}
                            src='/images/footer/dateBg.svg'
                            alt=''
                        />
                        <span>
                            ждем встречи!
                        </span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
