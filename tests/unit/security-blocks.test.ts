import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

// Import pure utility functions using tsconfig alias
import {
  safeHref,
  isExternalHref,
  slugifyVi,
  buildHeadingIndex,
} from '@/components/content/blocks-utils';

// Import BlocksRenderer component
import { BlocksRenderer } from '@/components/content/BlocksRenderer';
import type { BlocksContent } from '@/types/content';

describe('Security Unit Tests: safeHref Protocol Whitelist & Attack Vector Sanitization', () => {
  it('chặn giao thức nguy hiểm javascript: thường và in hoa', () => {
    assert.strictEqual(safeHref('javascript:alert(1)'), null);
    assert.strictEqual(safeHref('JAVASCRIPT:alert(1)'), null);
    assert.strictEqual(safeHref('JavaScript:alert(document.cookie)'), null);
  });

  it('chặn giao thức có khoảng trắng hoặc ký tự điều khiển (java\\nscript, java\\tscript, java\\0script)', () => {
    assert.strictEqual(safeHref('java\nscript:alert(1)'), null);
    assert.strictEqual(safeHref('java\tscript:alert(1)'), null);
    assert.strictEqual(safeHref('java\r\nscript:alert(1)'), null);
    assert.strictEqual(safeHref('java\0script:alert(1)'), null);
    assert.strictEqual(safeHref(' \t javascript:alert(1) '), null);
  });

  it('chặn giao thức data: (nguy cơ XSS payload HTML/JS)', () => {
    assert.strictEqual(safeHref('data:text/html,<script>alert(1)</script>'), null);
    assert.strictEqual(safeHref('DATA:text/html;base64,PHNjcmlwdD5hbGVydCgxKTwvc2NyaXB0Pg=='), null);
  });

  it('chặn giao thức vbscript:', () => {
    assert.strictEqual(safeHref('vbscript:msgbox(1)'), null);
    assert.strictEqual(safeHref('VBSCRIPT:msgbox("test")'), null);
  });

  it('chặn giao thức protocol-relative //evil.com', () => {
    assert.strictEqual(safeHref('//evil.com/phishing'), null);
    assert.strictEqual(safeHref('//malicious-site.vn'), null);
  });

  it('chấp nhận liên kết tương đối nội bộ an toàn', () => {
    assert.strictEqual(safeHref('/product/chu-ky-so-tu-xa'), '/product/chu-ky-so-tu-xa');
    assert.strictEqual(safeHref('/news-list?page=1'), '/news-list?page=1');
    assert.strictEqual(safeHref('#sec-1-tong-quan'), '#sec-1-tong-quan');
  });

  it('chấp nhận giao thức liên hệ hợp lệ: mailto: và tel:', () => {
    assert.strictEqual(safeHref('mailto:support@cavn.vn'), 'mailto:support@cavn.vn');
    assert.strictEqual(safeHref('tel:1900545407'), 'tel:1900545407');
  });

  it('chấp nhận liên kết HTTP / HTTPS tuyệt đối hợp lệ', () => {
    assert.strictEqual(safeHref('https://nacencomm.vn/support'), 'https://nacencomm.vn/support');
    assert.strictEqual(safeHref('http://example.com/guide'), 'http://example.com/guide');
  });
});

describe('Security Unit Tests: BlocksRenderer HTML Sanitization & Rendering', () => {
  it('liên kết ra ngoài (external) bắt buộc có rel="noopener noreferrer" và target="_blank"', () => {
    const mockContent: BlocksContent = [
      {
        type: 'paragraph',
        children: [
          {
            type: 'link',
            url: 'https://external-partner.com/docs',
            children: [{ type: 'text', text: 'Tài liệu đối tác bên ngoài' }],
          },
        ],
      },
    ];

    const html = renderToStaticMarkup(React.createElement(BlocksRenderer, { content: mockContent }));
    assert.match(html, /href="https:\/\/external-partner\.com\/docs"/);
    assert.match(html, /rel="noopener noreferrer"/);
    assert.match(html, /target="_blank"/);
  });

  it('liên kết nội bộ không có rel="noopener noreferrer" thừa thãi', () => {
    const mockContent: BlocksContent = [
      {
        type: 'paragraph',
        children: [
          {
            type: 'link',
            url: '/product/chu-ky-so-hsm-1',
            children: [{ type: 'text', text: 'Chữ ký số HSM CA2' }],
          },
        ],
      },
    ];

    const html = renderToStaticMarkup(React.createElement(BlocksRenderer, { content: mockContent }));
    assert.match(html, /href="\/product\/chu-ky-so-hsm-1"/);
    assert.doesNotMatch(html, /target="_blank"/);
  });

  it('vô hiệu hóa liên kết độc hại javascript: và hiển thị nội dung như văn bản thường (span)', () => {
    const mockContent: BlocksContent = [
      {
        type: 'paragraph',
        children: [
          {
            type: 'link',
            url: 'javascript:alert("hacked")',
            children: [{ type: 'text', text: 'Bấm vào đây để nhận quà' }],
          },
        ],
      },
    ];

    const html = renderToStaticMarkup(React.createElement(BlocksRenderer, { content: mockContent }));
    // Tuyệt đối không sinh thẻ <a href="javascript...">
    assert.doesNotMatch(html, /href=/);
    assert.doesNotMatch(html, /javascript:/);
    // Văn bản vẫn hiển thị an toàn
    assert.match(html, /Bấm vào đây để nhận quà/);
  });

  it('đoạn văn bản chứa thẻ <script> được escape an toàn thành chuỗi text, không thực thi', () => {
    const mockContent: BlocksContent = [
      {
        type: 'paragraph',
        children: [
          {
            type: 'text',
            text: '<script>alert("XSS Attack!");</script>',
          },
        ],
      },
    ];

    const html = renderToStaticMarkup(React.createElement(BlocksRenderer, { content: mockContent }));
    // React escape ký tự HTML < và >
    assert.doesNotMatch(html, /<script>/);
    assert.match(html, /&lt;script&gt;alert\(&quot;XSS Attack!&quot;\);&lt;\/script&gt;/);
  });

  it('tạo id tiêu đề bắt đầu bằng chữ số có tiền tố sec- để tương thích querySelector', () => {
    const mockContent: BlocksContent = [
      {
        type: 'heading',
        level: 2,
        children: [{ type: 'text', text: '1. Quy định mới' }],
      },
    ];

    const html = renderToStaticMarkup(React.createElement(BlocksRenderer, { content: mockContent }));
    assert.match(html, /id="sec-1-quy-dinh-moi"/);
  });
});
