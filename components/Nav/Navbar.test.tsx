import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router';
import { toast } from 'react-toastify';
import Navbar from './Navbar';
import { AuthContext, type UserRole } from '../../context/auth/AuthProvider';
import userEvent from '@testing-library/user-event';

// mocking react toastify so we don't need to worry about the context etc
vi.mock('react-toastify', () => ({
  toast: {
    success: vi.fn(),
    warn: vi.fn(),
  },
}));

const mockNavigate = vi.fn();
// mocking react-router so we can test if navigate was called correctly.
vi.mock('react-router', async () => {
  const actual = await vi.importActual('react-router');
  return {
    ...actual,
    useNavigate: () => mockNavigate,
    Link: ({ children, to, ...props }: any) => (
      <a href={to} {...props}>
        {children}
      </a>
    ),
  };
});

describe('Navbar', () => {
  const mockLogout = vi.fn();
  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('when user is not logged in', () => {
    const contextValue = {
      loggedInUser: null,
      httpClient: null,
      login: vi.fn(),
      logout: mockLogout,
    };

    it('displays Guest welcome message', () => {
      render(
        <BrowserRouter>
          <AuthContext.Provider value={contextValue}>
            <Navbar />
          </AuthContext.Provider>
        </BrowserRouter>
      );
      expect(screen.getByText('Welcome Guest')).toBeInTheDocument();
    });

    it('shows only login link', () => {
      render(
        <BrowserRouter>
          <AuthContext.Provider value={contextValue}>
            <Navbar />
          </AuthContext.Provider>
        </BrowserRouter>
      );

      expect(screen.getByText('Login')).toBeInTheDocument();
      expect(screen.getByText('Login').closest('a')).toHaveAttribute(
        'href',
        '/login'
      );

      expect(screen.queryByText('Logout')).not.toBeInTheDocument();

      expect(screen.queryByText('Cohorts')).not.toBeInTheDocument();
      expect(screen.queryByText('Create Cohort')).not.toBeInTheDocument();
      expect(screen.queryByText('My Cohort')).not.toBeInTheDocument();
    });
  });

  describe('when user is logged in', () => {
    describe('as an ADMIN', () => {
      const contextValue = {
        loggedInUser: {
          id: 1,
          email: 'admin@example.com',
          role: 'ADMIN' as UserRole,
        },
        httpClient: null,
        login: vi.fn(),
        logout: mockLogout,
      };

      it('displays user email in welcome message', () => {
        render(
          <BrowserRouter>
            <AuthContext.Provider value={contextValue}>
              <Navbar />
            </AuthContext.Provider>
          </BrowserRouter>
        );
        expect(
          screen.getByText('Welcome admin@example.com')
        ).toBeInTheDocument();
      });

      it('shows admin-specific navigation links', () => {
        render(
          <BrowserRouter>
            <AuthContext.Provider value={contextValue}>
              <Navbar />
            </AuthContext.Provider>
          </BrowserRouter>
        );

        expect(screen.getByText('Cohorts')).toBeInTheDocument();
        expect(screen.getByText('Cohorts').closest('a')).toHaveAttribute(
          'href',
          '/cohorts'
        );

        expect(screen.getByText('Create Cohort')).toBeInTheDocument();
        expect(screen.getByText('Create Cohort').closest('a')).toHaveAttribute(
          'href',
          '/cohorts/create'
        );

        expect(screen.getByText('Logout')).toBeInTheDocument();

        expect(screen.queryByText('My Cohort')).not.toBeInTheDocument();
        expect(screen.queryByText('Login')).not.toBeInTheDocument();
      });

      describe('logout functionality', () => {
        it('calls logout function when logout button is clicked', async () => {
          const user = userEvent.setup();
          mockLogout.mockResolvedValue(undefined);

          render(
            <BrowserRouter>
              <AuthContext.Provider value={contextValue}>
                <Navbar />
              </AuthContext.Provider>
            </BrowserRouter>
          );

          const logoutButton = screen.getByText('Logout');
          await user.click(logoutButton);

          await waitFor(() => {
            expect(mockLogout).toHaveBeenCalledTimes(1);
            expect(toast.success).toHaveBeenCalledWith(
              'Succesfully logged out'
            );
            expect(mockNavigate).toHaveBeenCalledWith('/login');
          });
        });

        it('handles logout failure', async () => {
          mockLogout.mockRejectedValue(new Error('Logout failed'));
          const user = userEvent.setup();
          render(
            <BrowserRouter>
              <AuthContext.Provider value={contextValue}>
                <Navbar />
              </AuthContext.Provider>
            </BrowserRouter>
          );

          const logoutButton = screen.getByText('Logout');
          await user.click(logoutButton);

          await waitFor(() => {
            expect(mockLogout).toHaveBeenCalledTimes(1);
            expect(toast.warn).toHaveBeenCalledWith('failed to logout');
          });
        });
      });
    });

    describe('as a TALENT', () => {
      const contextValue = {
        loggedInUser: {
          id: 2,
          email: 'talent@example.com',
          role: 'TALENT' as UserRole,
        },
        httpClient: null,
        login: vi.fn(),
        logout: mockLogout,
      };

      it('shows talent-specific navigation links', () => {
        render(
          <BrowserRouter>
            <AuthContext.Provider value={contextValue}>
              <Navbar />
            </AuthContext.Provider>
          </BrowserRouter>
        );

        expect(screen.getByText('Cohorts')).toBeInTheDocument();
        expect(screen.getByText('Create Cohort')).toBeInTheDocument();
        expect(screen.getByText('Logout')).toBeInTheDocument();

        expect(screen.queryByText('My Cohort')).not.toBeInTheDocument();
      });
    });

    describe('as a COACH', () => {
      const contextValue = {
        loggedInUser: {
          id: 3,
          email: 'coach@example.com',
          role: 'COACH' as UserRole,
        },
        httpClient: null,
        login: vi.fn(),
        logout: mockLogout,
      };

      it('shows coach-specific navigation links', () => {
        render(
          <BrowserRouter>
            <AuthContext.Provider value={contextValue}>
              <Navbar />
            </AuthContext.Provider>
          </BrowserRouter>
        );

        expect(screen.getByText('Cohorts')).toBeInTheDocument();
        expect(screen.getByText('Create Cohort')).toBeInTheDocument();
        expect(screen.getByText('Logout')).toBeInTheDocument();

        expect(screen.queryByText('My Cohort')).not.toBeInTheDocument();
      });
    });

    describe('as a STUDENT', () => {
      const contextValue = {
        loggedInUser: {
          id: 4,
          email: 'student@example.com',
          role: 'STUDENT' as UserRole,
        },
        httpClient: null,
        login: vi.fn(),
        logout: mockLogout,
      };

      it('shows student-specific navigation links', () => {
        render(
          <BrowserRouter>
            <AuthContext.Provider value={contextValue}>
              <Navbar />
            </AuthContext.Provider>
          </BrowserRouter>
        );

        expect(screen.getByText('My Cohort')).toBeInTheDocument();
        expect(screen.getByText('My Cohort').closest('a')).toHaveAttribute(
          'href',
          '/students/cohort'
        );

        expect(screen.getByText('Logout')).toBeInTheDocument();

        // Should not show admin/talent/coach links
        expect(screen.queryByText('Cohorts')).not.toBeInTheDocument();
        expect(screen.queryByText('Create Cohort')).not.toBeInTheDocument();
      });
    });

    describe('as a CANDIDATE', () => {
      const contextValue = {
        loggedInUser: {
          id: 5,
          email: 'candidate@example.com',
          role: 'CANDIDATE' as UserRole,
        },
        httpClient: null,
        login: vi.fn(),
        logout: mockLogout,
      };

      it('shows only logout button for candidate', () => {
        render(
          <BrowserRouter>
            <AuthContext.Provider value={contextValue}>
              <Navbar />
            </AuthContext.Provider>
          </BrowserRouter>
        );

        expect(
          screen.getByText('Welcome candidate@example.com')
        ).toBeInTheDocument();
        expect(screen.getByText('Logout')).toBeInTheDocument();

        expect(screen.queryByText('Cohorts')).not.toBeInTheDocument();
        expect(screen.queryByText('Create Cohort')).not.toBeInTheDocument();
        expect(screen.queryByText('My Cohort')).not.toBeInTheDocument();
      });
    });
  });

  describe('styling', () => {
    const contextValue = {
      loggedInUser: {
        id: 1,
        email: 'admin@example.com',
        role: 'ADMIN' as UserRole,
      },
      httpClient: null,
      login: vi.fn(),
      logout: mockLogout,
    };

    it('applies correct tailwind styles to navigation elements', () => {
      render(
        <BrowserRouter>
          <AuthContext.Provider value={contextValue}>
            <Navbar />
          </AuthContext.Provider>
        </BrowserRouter>
      );

      const nav = screen.getByRole('navigation');
      expect(nav).toHaveClass(
        'bg-white',
        'dark:bg-gray-800',
        'border-b',
        'border-gray-200',
        'dark:border-gray-700'
      );

      const cohortsLink = screen.getByText('Cohorts');
      expect(cohortsLink).toHaveClass(
        'text-nology-purple',
        'hover:text-charcoal-blue',
        'font-medium'
      );

      const logoutButton = screen.getByText('Logout');
      expect(logoutButton).toHaveClass(
        'text-nology-purple',
        'hover:text-charcoal-blue',
        'font-medium'
      );
    });
  });
});
