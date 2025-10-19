const validateReview = (req, res, next) => {
  const { restaurantId, userName, rating, comment } = req.body;
  const errors = [];

  // 🧩 ตรวจสอบ restaurantId
  if (restaurantId === undefined || restaurantId === null || restaurantId === '') {
    errors.push('restaurantId is required');
  } else if (isNaN(Number(restaurantId))) {
    errors.push('restaurantId must be a number');
  }

  // 🧩 ตรวจสอบ userName
  if (!userName || typeof userName !== 'string' || userName.trim() === '') {
    errors.push('userName is required');
  } else if (userName.length < 2 || userName.length > 50) {
    errors.push('userName length must be between 2 and 50 characters');
  } else if (/<script|<\/script>|[<>]/i.test(userName)) {
    errors.push('userName contains unsafe characters');
  }

  // 🧩 ตรวจสอบ rating
  if (rating === undefined || rating === null || rating === '') {
    errors.push('rating is required');
  } else if (isNaN(Number(rating))) {
    errors.push('rating must be a number');
  } else if (Number(rating) < 1 || Number(rating) > 5) {
    errors.push('rating must be between 1 and 5');
  }

  // 🧩 ตรวจสอบ comment
  if (!comment || typeof comment !== 'string' || comment.trim() === '') {
    errors.push('comment is required');
  } else if (comment.length < 10 || comment.length > 500) {
    errors.push('comment length must be between 10 and 500 characters');
  } else if (/<script|<\/script>|[<>]/i.test(comment)) {
    errors.push('comment contains unsafe characters');
  }

  // ถ้ามี error → ส่ง response กลับ
  if (errors.length > 0) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: errors
    });
  }

  next();
};

module.exports = {
  validateReview
};
