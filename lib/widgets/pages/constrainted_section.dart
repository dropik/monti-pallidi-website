import 'package:flutter/material.dart';

class ConstraintedSection extends StatelessWidget {
  final Widget child;
  final bool isMobile;

  const ConstraintedSection({
    super.key,
    required this.child,
    this.isMobile = false,
  });

  @override
  Widget build(BuildContext context) {
    return UnconstrainedBox(
      child: SizedBox(
        width: MediaQuery.of(context).size.width <= 2500
            ? MediaQuery.of(context).size.width
            : 2500,
        child: Padding(
          padding: !isMobile
              ? const EdgeInsets.symmetric(horizontal: 32, vertical: 12)
              : const EdgeInsets.all(12),
          child: child,
        ),
      ),
    );
  }
}
