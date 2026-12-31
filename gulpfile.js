import gulp, { series } from 'gulp';
import imagemin from 'gulp-imagemin';

  function copyjs() {
    return gulp.src('src/js/*')
            .pipe(gulp.dest('dist/js'))
  }

  function copymain() {
    return gulp.src('src/*')
            .pipe(gulp.dest('dist'))
  }

  function optimiseimages() { 
    return gulp.src('src/img/*', { encoding: false })
        .pipe(imagemin())
        .pipe(gulp.dest('dist/img'))
  }

export default series(copyjs, copymain, optimiseimages);




