import passport from 'passport';
import localStategy from '../middlewares/localStrategy.js';
import { accessTokenStrategy } from '../middlewares/jwtStrategy.js';

passport.use('access-token', accessTokenStrategy);
passport.use(localStategy);

export default passport;