import 'package:flutter/material.dart';

class ConstraintedList extends StatelessWidget {
  final Widget child;

  const ConstraintedList({
    super.key,
    required this.child,
  });

  @override
  Widget build(BuildContext context) {
    return ListView(
      children: [
        UnconstrainedBox(
          child: SizedBox(
            width: MediaQuery.of(context).size.width <= 2500
                ? MediaQuery.of(context).size.width
                : 2500,
            child: Padding(
              padding: const EdgeInsets.symmetric(horizontal: 32, vertical: 12),
              child: child,
            ),
          ),
        ),
      ],
    );
  }
}
