export interface TableData {
    headers: string[];
    rows: string[][];
}

export interface Section {
    id: string;
    title: string;
    paragraphs: string[];
    tables?: TableData[];
}

export interface Reference {
    id: number;
    text: string;
    url: string;
    apaFormatted?: string;
}

export interface ReportContent {
    title: string;
    abstract: string;
    keywords: string[];
    introduction: string;
    sections: Section[];
    conclusionTitle: string;
    conclusionParagraphs: string[];
    references: Reference[];
}
