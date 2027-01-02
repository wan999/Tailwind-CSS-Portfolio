import gulp, { series } from 'gulp';
// import imagemin, { gifsicle, mozjpeg, optipng, svgo } from 'gulp-imagemin';

  function copyjs() {
    return gulp.src('src/js/*')
            .pipe(gulp.dest('dist/js'))
  }

  function copymain() {
    return gulp.src('src/*')
            .pipe(gulp.dest('dist'))
  }

  // function optimiseimages() { 
  //   return gulp.src('src/img/*', { encoding: false })
  //     .pipe(imagemin([
  //       gifsicle({ interlaced: true }),
  //       mozjpeg({ quality: 75, progressive: true }),
  //       optipng({ optimizationLevel: 5 }),
  //       svgo()
  //     ]))
  //     .pipe(gulp.dest('dist/img'));
  // }

export default series(copyjs, copymain);




