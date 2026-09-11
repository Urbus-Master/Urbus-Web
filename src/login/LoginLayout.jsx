import { makeStyles } from 'tss-react/mui';

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    minHeight: '100vh',
    position: 'relative',
    overflow: 'hidden',
    backgroundColor: theme.palette.background.default,
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    zIndex: 1,
    padding: theme.spacing(3),
  },
  formContainer: {
    maxWidth: '420px',
    width: '100%',
    padding: theme.spacing(5),
    borderRadius: '16px',
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.mode === 'dark' ? 'rgba(255, 255, 255, 0.08)' : theme.palette.neutral.main}22`,
    boxShadow: '0 12px 32px -12px rgba(5, 20, 80, 0.35)',
    [theme.breakpoints.down('sm')]: {
      padding: theme.spacing(4),
    },
  },
}));

const LoginLayout = ({ children }) => {
  const { classes } = useStyles();

  return (
    <main className={classes.root}>
      <div className={classes.content}>
        <div className={classes.formContainer}>{children}</div>
      </div>
    </main>
  );
};

export default LoginLayout;
