import axios from "axios";
import * as cheerio from "cheerio";
import puppeteer from "puppeteer";

export interface FetchResult {
  text: string;
  htmlSize: number;
  finalUrl: string;
}

export async function fetchStaticPage(url: string): Promise<FetchResult> {
  const res = await axios.get(url, {
   timeout: 45000,
  maxRedirects: 10,
  decompress: true,
  headers: {
    "User-Agent": "Mozilla/5.0 (ComplianceBot)",
    "Accept-Encoding": "gzip,deflate,br"
  }
  });
  // console.log("res", res)
  const finalUrl =
    (res.request?.res?.responseUrl as string) || url;

  const $ = await cheerio.load(res.data);
  const text = $("body").text().replace(/\s+/g, " ").trim();

  return {
    text,
    htmlSize: res.data.length,
    finalUrl
  };
}

export async function fetchDynamicPage(url: string): Promise<string> {
  const browser = await puppeteer.launch({
    headless: true,
    args: ["--no-sandbox"]
  });

  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle0" });

  const text = await page.evaluate(() => document.body.innerText);
  await browser.close();

  return text.replace(/\s+/g, " ").trim();
}
