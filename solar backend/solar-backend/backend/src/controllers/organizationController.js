const Organization = require('../models/Organization');

// @desc    Get organization by ID
// @route   GET /api/organizations/:id
// @access  Private (authenticated users)
const getOrganization = async (req, res) => {
  try {
    const { id } = req.params;

    // Check if user is admin or requesting their own organization
    if (req.user.role !== 'admin' && req.user.organization.toString() !== id) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }

    // Find organization by ID
    const organization = await Organization.findById(id);
    
    if (!organization) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    res.json(organization);
  } catch (error) {
    console.error('Get organization error:', error);
    res.status(500).json({ message: 'Server error while fetching organization' });
  }
};

// @desc    Update organization by ID
// @route   PUT /api/organizations/:id
// @access  Private (authenticated users)
const updateOrganization = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Check if user is admin or requesting to update their own organization
    if (req.user.role !== 'admin' && req.user.organization.toString() !== id) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }

    // Validate organization type if provided
    if (updateData.type && !['school', 'sme'].includes(updateData.type)) {
      return res.status(400).json({ message: 'Invalid organization type. Must be "school" or "sme".' });
    }

    // Remove fields that shouldn't be updated
    delete updateData._id;
    delete updateData.__v;
    delete updateData.createdAt;

    // Update organization
    const organization = await Organization.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!organization) {
      return res.status(404).json({ message: 'Organization not found' });
    }

    res.json(organization);
  } catch (error) {
    console.error('Update organization error:', error);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Invalid data provided', error: error.message });
    }
    res.status(500).json({ message: 'Server error while updating organization' });
  }
};

// @desc    Get all organizations
// @route   GET /api/organizations
// @access  Private (admin users only)
const getAllOrganizations = async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied. Admin privileges required.' });
    }

    // Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Find all organizations with pagination
    const organizations = await Organization.find()
      .skip(skip)
      .limit(limit)
      .sort({ createdAt: -1 });

    // Get total count for pagination info
    const total = await Organization.countDocuments();

    res.json({
      organizations,
      pagination: {
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        total
      }
    });
  } catch (error) {
    console.error('Get all organizations error:', error);
    res.status(500).json({ message: 'Server error while fetching organizations' });
  }
};

module.exports = {
  getOrganization,
  updateOrganization,
  getAllOrganizations
};