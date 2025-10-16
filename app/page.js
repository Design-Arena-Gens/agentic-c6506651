'use client';

import { useEffect, useRef } from 'react';

export default function LibraryArchitecture() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;

    canvas.width = 1400 * dpr;
    canvas.height = 1000 * dpr;
    canvas.style.width = '1400px';
    canvas.style.height = '1000px';

    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.fillStyle = '#f8f9fa';
    ctx.fillRect(0, 0, 1400, 1000);

    // Helper functions
    const drawBox = (x, y, width, height, title, color, items = []) => {
      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      // Box
      ctx.fillStyle = color;
      ctx.fillRect(x, y, width, height);
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, height);

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;

      // Title
      ctx.fillStyle = '#fff';
      ctx.fillRect(x, y, width, 35);
      ctx.strokeRect(x, y, width, 35);

      ctx.fillStyle = '#333';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(title, x + width / 2, y + 23);

      // Items
      ctx.font = '14px Arial';
      ctx.textAlign = 'left';
      items.forEach((item, idx) => {
        ctx.fillText(`• ${item}`, x + 15, y + 60 + idx * 25);
      });
    };

    const drawArrow = (x1, y1, x2, y2, label = '', bidirectional = false) => {
      ctx.strokeStyle = '#495057';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();

      // Arrow head
      const angle = Math.atan2(y2 - y1, x2 - x1);
      const arrowSize = 10;

      ctx.fillStyle = '#495057';
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(
        x2 - arrowSize * Math.cos(angle - Math.PI / 6),
        y2 - arrowSize * Math.sin(angle - Math.PI / 6)
      );
      ctx.lineTo(
        x2 - arrowSize * Math.cos(angle + Math.PI / 6),
        y2 - arrowSize * Math.sin(angle + Math.PI / 6)
      );
      ctx.closePath();
      ctx.fill();

      // Bidirectional arrow
      if (bidirectional) {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(
          x1 + arrowSize * Math.cos(angle - Math.PI / 6),
          y1 + arrowSize * Math.sin(angle - Math.PI / 6)
        );
        ctx.lineTo(
          x1 + arrowSize * Math.cos(angle + Math.PI / 6),
          y1 + arrowSize * Math.sin(angle + Math.PI / 6)
        );
        ctx.closePath();
        ctx.fill();
      }

      // Label
      if (label) {
        const midX = (x1 + x2) / 2;
        const midY = (y1 + y2) / 2;
        ctx.fillStyle = '#fff';
        ctx.fillRect(midX - 40, midY - 10, 80, 20);
        ctx.fillStyle = '#495057';
        ctx.font = '12px Arial';
        ctx.textAlign = 'center';
        ctx.fillText(label, midX, midY + 5);
      }
    };

    const drawCylinder = (x, y, width, height, title) => {
      const ellipseHeight = 15;

      // Shadow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.1)';
      ctx.shadowBlur = 10;
      ctx.shadowOffsetX = 2;
      ctx.shadowOffsetY = 2;

      // Main body
      ctx.fillStyle = '#4dabf7';
      ctx.fillRect(x, y + ellipseHeight, width, height - ellipseHeight);
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y + ellipseHeight, width, height - ellipseHeight);

      // Top ellipse
      ctx.beginPath();
      ctx.ellipse(x + width / 2, y + ellipseHeight, width / 2, ellipseHeight, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Bottom ellipse
      ctx.beginPath();
      ctx.ellipse(x + width / 2, y + height, width / 2, ellipseHeight, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Reset shadow
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;

      // Title
      ctx.fillStyle = '#333';
      ctx.font = 'bold 14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(title, x + width / 2, y + height / 2 + 5);
    };

    // Title
    ctx.fillStyle = '#212529';
    ctx.font = 'bold 28px Arial';
    ctx.textAlign = 'center';
    ctx.fillText('Library Management System Architecture', 700, 40);

    // Presentation Layer
    drawBox(50, 80, 280, 180, 'Presentation Layer', '#e7f5ff', [
      'Web Interface (React)',
      'Mobile App',
      'Admin Dashboard',
      'User Portal',
      'Search Interface'
    ]);

    // Application Layer
    drawBox(420, 80, 560, 180, 'Application Layer', '#d0ebff', [
      'Authentication & Authorization',
      'Book Management Service',
      'User Management Service',
      'Borrowing & Returns Service',
      'Notification Service',
      'Search & Catalog Service',
      'Fine & Payment Service',
      'Reporting & Analytics'
    ]);

    // Business Logic Layer
    drawBox(420, 290, 270, 180, 'Business Logic', '#fff3bf', [
      'Validation Logic',
      'Business Rules Engine',
      'Workflow Management',
      'Fine Calculation',
      'Reservation Logic'
    ]);

    // Integration Layer
    drawBox(710, 290, 270, 180, 'Integration Layer', '#ffe8cc', [
      'Email Service',
      'SMS Gateway',
      'Payment Gateway',
      'External Libraries API',
      'Cloud Storage'
    ]);

    // Data Access Layer
    drawBox(420, 500, 560, 120, 'Data Access Layer', '#d3f9d8', [
      'ORM/Data Mapper',
      'Repository Pattern',
      'Query Builder',
      'Cache Manager'
    ]);

    // Databases
    drawCylinder(100, 680, 150, 100, 'Main Database\n(PostgreSQL)');
    drawCylinder(300, 680, 150, 100, 'Cache\n(Redis)');
    drawCylinder(500, 680, 150, 100, 'Search Engine\n(Elasticsearch)');
    drawCylinder(700, 680, 150, 100, 'File Storage\n(S3)');
    drawCylinder(900, 680, 150, 100, 'Analytics DB\n(MongoDB)');

    // Security Layer (side box)
    drawBox(1050, 80, 280, 180, 'Security Layer', '#ffc9c9', [
      'Authentication (JWT)',
      'Authorization (RBAC)',
      'Input Validation',
      'Encryption',
      'Audit Logging',
      'Rate Limiting'
    ]);

    // External Systems
    drawBox(1050, 290, 280, 130, 'External Systems', '#e599f7', [
      'Email Provider',
      'SMS Provider',
      'Payment Processor',
      'Library Consortium'
    ]);

    // Monitoring & Logging
    drawBox(1050, 450, 280, 130, 'Infrastructure', '#b2f2bb', [
      'Application Monitoring',
      'Error Tracking',
      'Log Aggregation',
      'Performance Metrics'
    ]);

    // Arrows - Presentation to Application
    drawArrow(190, 260, 555, 290, 'HTTP/REST', true);

    // Arrows - Application to Business Logic
    drawArrow(555, 260, 555, 290);

    // Arrows - Application to Integration
    drawArrow(845, 260, 845, 290);

    // Arrows - Business Logic to Data Access
    drawArrow(555, 470, 555, 500);

    // Arrows - Integration to Data Access
    drawArrow(845, 470, 845, 500);

    // Arrows - Data Access to Databases
    drawArrow(500, 620, 175, 680);
    drawArrow(550, 620, 375, 680);
    drawArrow(620, 620, 575, 680);
    drawArrow(700, 620, 775, 680);
    drawArrow(800, 620, 975, 680);

    // Arrows - Security Layer
    drawArrow(980, 170, 1050, 170, 'Secure', true);

    // Arrows - External Systems
    drawArrow(980, 355, 1050, 355, 'API Calls');

    // Legend
    ctx.fillStyle = '#fff';
    ctx.fillRect(1050, 610, 280, 180);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 2;
    ctx.strokeRect(1050, 610, 280, 180);

    ctx.fillStyle = '#333';
    ctx.font = 'bold 16px Arial';
    ctx.textAlign = 'left';
    ctx.fillText('Key Components:', 1065, 635);

    ctx.font = '13px Arial';
    ctx.fillText('• Users: Students, Staff, Librarians', 1065, 665);
    ctx.fillText('• Books: Catalog, Inventory', 1065, 690);
    ctx.fillText('• Transactions: Borrow, Return', 1065, 715);
    ctx.fillText('• Reservations: Queue System', 1065, 740);
    ctx.fillText('• Fines: Calculation & Payment', 1065, 765);

  }, []);

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '20px',
      backgroundColor: '#f8f9fa'
    }}>
      <canvas
        ref={canvasRef}
        style={{
          border: '2px solid #dee2e6',
          borderRadius: '8px',
          backgroundColor: '#fff',
          boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)'
        }}
      />
      <div style={{
        marginTop: '20px',
        maxWidth: '1400px',
        padding: '20px',
        backgroundColor: '#fff',
        borderRadius: '8px',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.1)'
      }}>
        <h2 style={{ marginBottom: '15px', color: '#212529' }}>Architecture Overview</h2>
        <p style={{ marginBottom: '10px', lineHeight: '1.6', color: '#495057' }}>
          This library management system follows a multi-layered architecture pattern with clear separation of concerns:
        </p>
        <ul style={{ lineHeight: '1.8', color: '#495057' }}>
          <li><strong>Presentation Layer:</strong> User interfaces for patrons and staff</li>
          <li><strong>Application Layer:</strong> Core services managing business operations</li>
          <li><strong>Business Logic:</strong> Rules and workflows for library operations</li>
          <li><strong>Integration Layer:</strong> External service connections</li>
          <li><strong>Data Access Layer:</strong> Database abstraction and caching</li>
          <li><strong>Data Storage:</strong> Multiple databases for different data types</li>
          <li><strong>Security Layer:</strong> Cross-cutting security concerns</li>
        </ul>
      </div>
    </div>
  );
}
