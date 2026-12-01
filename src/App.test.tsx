import { fireEvent, render, screen } from '@testing-library/react';
import React from 'react';
import { expect, test } from 'vitest';

import App from './App';

test('renders curved-header pure-white sections and floating auto-hiding tabs', async () => {
  const { baseElement } = render(<App />);
  expect(baseElement).toBeDefined();

  expect(await screen.findByText('Panorama metabólico')).toBeInTheDocument();
  expect(screen.getAllByRole('tab')).toHaveLength(5);

  const homeTab = screen.getByRole('tab', { name: 'Inicio' });
  expect(homeTab).toHaveClass('floating-tab-item--active');
  expect(homeTab.querySelector('.floating-tab-label')).toHaveAttribute('aria-hidden', 'true');

  const patientsTab = screen.getByRole('tab', { name: 'Pacientes' });
  expect(patientsTab.querySelector('.floating-tab-label')).toHaveAttribute('aria-hidden', 'false');

  fireEvent.click(patientsTab);
  expect(await screen.findByText('Control clínico y evolución')).toBeInTheDocument();
  expect(patientsTab).toHaveClass('floating-tab-item--active');

  fireEvent.click(screen.getByRole('tab', { name: 'Nutrición' }));
  expect(await screen.findByText('Dietas, porciones y recetas')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: 'Hábitos' }));
  expect(await screen.findByText('Rutinas y tareas asignadas')).toBeInTheDocument();

  fireEvent.click(screen.getByRole('tab', { name: 'Agenda' }));
  expect(await screen.findByText('Programación e historial')).toBeInTheDocument();
}, 15000);
