import { useState } from 'react';
import { useTranslation, Trans } from 'react-i18next';

import './participationPage.css';
import documentationPDF from '../assets/documents/MPdocs.pdf'

const REPO_URL = "https://github.com/AI-Pop-Up-Lab/cssci-capstone-app";

function ParticipationPage() {

  const { t } = useTranslation();

  return (
    <div className="ParticipationPage unbounded-weight300">

      <div id='participation-header'>
        <h1>{t('participationPage.header')}</h1>
      </div>

      <div id='participation-brief'>
        <p>
          <Trans
            i18nKey="participationPage.brief"
            values={{ email: "roberto.cerina@mechanical-pollster.com" }}
            components={{ bold: <strong /> }}
          />
        </p>
      </div>

      <div id='participation-code'>
        <h1>{t('participationPage.code.title')}</h1>
        <p>
          <Trans
            i18nKey="participationPage.code.text"
            components={{
              repoLink: (
                <a href={REPO_URL} target="_blank" rel="noopener noreferrer" />
              ),
              docsLink: <a href="#participation-docs" />,
            }}
          />
        </p>
      </div>

      <div id='participation-roles'>
        <h1>{t('participationPage.roles.title')}</h1>
        <p>
          <Trans
            i18nKey="participationPage.roles.text"
            components={{
              italic: <em />,
            }}
          />
        </p>
      </div>

      <div id='participation-docs'>
        <h1>{t('participationPage.docs.title')}</h1>
        <p>{t('participationPage.docs.text')}</p>

        <div id='participation-docs-pdfwrapper'>
          <object
            data={documentationPDF}
            type="application/pdf"
          >
            <p>
              {t('participationPage.docs.fallback')}{" "}
              <a href="/docs/documentation.pdf" target="_blank" rel="noopener noreferrer">
                {t('participationPage.docs.download')}
              </a>
            </p>
          </object>
        </div>

      </div>


    </div>
  );
}

export default ParticipationPage;