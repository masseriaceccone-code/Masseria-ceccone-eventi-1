
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';
import { EventOrder } from '../types';

/**
 * Builds the jsPDF document for the kitchen with extra large fonts, 
 * no bold for items, clean separators and highly optimized vertical spacing.
 */
const buildPDFDocument = (order: EventOrder): jsPDF => {
  const doc = new jsPDF();
  const sideMargin = 10; // Margine laterale minimo (1cm)
  const pageWidth = 210; // Larghezza totale A4
  const contentWidth = pageWidth - (sideMargin * 2); // Larghezza utile (190mm)
  const rightBoundary = sideMargin + contentWidth; // Fine dell'area di contenuto
  
  // Margine superiore impostato a 3cm (30mm)
  let cursorY = 35; 

  // --- CONFIGURAZIONE RIQUADRO INFORMATIVO ---
  const hasSpecialDiets = order.paxCeliaci > 0 || order.paxVegani > 0 || order.paxVegetariani > 0;
  const hasNotes = !!order.intolerances;
  const hasDietsOrNotes = hasSpecialDiets || hasNotes;
  
  const baseFontSize = 13;
  const titleFontSize = 18;
  
  let splitNotes: string[] = [];
  if (hasNotes) {
    doc.setFontSize(baseFontSize);
    splitNotes = doc.splitTextToSize(`NOTE: ${order.intolerances}`, contentWidth - 4);
  }

  let boxHeight = 24; 
  if (hasSpecialDiets) boxHeight += 10;
  if (hasNotes) boxHeight += (splitNotes.length * 6) + 2;

  // Disegno riquadro (Top = 3cm)
  doc.setDrawColor(160, 160, 160);
  doc.setLineWidth(0.3);
  doc.setFillColor(248, 248, 248);
  doc.rect(sideMargin - 2, cursorY - 5, contentWidth + 4, boxHeight, 'FD');

  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  
  doc.setFontSize(titleFontSize);
  doc.text(`${order.clientName.toUpperCase()}`, sideMargin, cursorY + 4);
  
  doc.setFontSize(baseFontSize);
  const dateStr = order.eventDate ? new Date(order.eventDate).toLocaleDateString('it-IT') : 'N/D';
  const totalPax = (order.adults || 0) + (order.children || 0);
  const generalDataLine = `DATA: ${dateStr}   |   ORA: ${order.eventTime}   |   PAX: ${totalPax} (AD: ${order.adults || 0} - BM: ${order.children || 0})`;
  doc.text(generalDataLine, sideMargin, cursorY + 13);

  let currentY = cursorY + 19;

  if (hasDietsOrNotes) {
    doc.setDrawColor(220, 220, 220);
    doc.line(sideMargin, currentY - 3, rightBoundary, currentY - 3);

    if (hasSpecialDiets) {
      doc.setFontSize(baseFontSize);
      doc.setFont('helvetica', 'bold');
      let dietStr = `CELIACI: ${order.paxCeliaci}   |   VEGANI: ${order.paxVegani}   |   VEGETARIANI: ${order.paxVegetariani}`;
      doc.text(dietStr, sideMargin, currentY + 3);
      currentY += 9;
    }

    if (hasNotes) {
      doc.setFontSize(baseFontSize);
      doc.setFont('helvetica', 'normal'); 
      doc.text(splitNotes, sideMargin, currentY + 1);
    }
  }

  cursorY += boxHeight + 12;

  // --- SEZIONE MENU ---
  order.courses.forEach((course, index) => {
    const validItems = course.items.filter(item => item.trim() !== '');
    if (validItems.length === 0) return;

    if (cursorY > 270) {
      doc.addPage();
      cursorY = 30; 
    }

    if (index > 0) {
      // Linea separatrice marcata tra le uscite
      doc.setDrawColor(180, 180, 180);
      doc.setLineWidth(0.4);
      doc.line(sideMargin, cursorY - 6, rightBoundary, cursorY - 6);
      cursorY += 2;
    }

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(20); 
    doc.setFont('helvetica', 'normal');
    
    validItems.forEach(item => {
      if (cursorY > 280) {
        doc.addPage();
        cursorY = 30;
      }
      doc.text(item.toUpperCase(), sideMargin + 5, cursorY);
      cursorY += 9.5; 
    });
    
    cursorY += 1.5; 
  });

  const pageCount = (doc as any).internal.getNumberOfPages();
  doc.setPage(pageCount);
  doc.setFontSize(8);
  doc.setTextColor(150, 150, 150);
  doc.text('Scheda servizio banchettistica interna - Masseria Ceccone', 105, 290, { align: 'center' });

  return doc;
};

export const generateKitchenPDF = async (order: EventOrder) => {
  const doc = buildPDFDocument(order);
  const filename = `Cucina_${order.clientName.replace(/\s+/g, '_')}_${order.eventTime.replace(':', '')}.pdf`;
  doc.save(filename);
};
